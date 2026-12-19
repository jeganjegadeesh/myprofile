<?php

namespace Tests\Feature;

use App\Models\Admin;
use App\Models\ContactMessage;
use App\Models\Profile;
use App\Models\Project;
use Database\Seeders\DatabaseSeeder;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Illuminate\Http\UploadedFile;
use Illuminate\Support\Facades\File;
use Tests\TestCase;

class AdminCmsTest extends TestCase
{
    use RefreshDatabase;

    private Admin $admin;

    protected function setUp(): void
    {
        parent::setUp();
        $this->seed(DatabaseSeeder::class);
        $this->admin = Admin::where('email', 'admin@portfolio.local')->firstOrFail();
    }

    protected function tearDown(): void
    {
        // Clean up any test uploads created under public/uploads during tests
        foreach (['profile', 'resume', 'projects'] as $dir) {
            $path = public_path('uploads/' . $dir);
            if (File::isDirectory($path)) {
                File::deleteDirectory($path);
            }
        }
        parent::tearDown();
    }

    public function test_guest_cannot_access_admin_routes(): void
    {
        $this->get('/admin')->assertRedirect('/admin/login');
        $this->get('/admin/projects')->assertRedirect('/admin/login');
        $this->get('/admin/messages')->assertRedirect('/admin/login');
        $this->post('/admin/profile', [])->assertRedirect('/admin/login');
    }

    public function test_admin_can_login_and_logout(): void
    {
        $this->post('/admin/login', [
            'email' => 'admin@portfolio.local',
            'password' => 'wrong-password',
        ])->assertSessionHasErrors('email');

        $this->assertGuest();

        $this->post('/admin/login', [
            'email' => 'admin@portfolio.local',
            'password' => 'Admin@123456',
        ])->assertRedirect('/admin');

        $this->assertAuthenticatedAs($this->admin);

        $this->post('/admin/logout')->assertRedirect('/admin/login');
        $this->assertGuest();
    }

    public function test_admin_can_update_profile_with_image_and_resume_cleanup(): void
    {
        $this->actingAs($this->admin);

        $image = UploadedFile::fake()->image('avatar.png', 300, 300);
        $pdf = UploadedFile::fake()->create('resume.pdf', 120, 'application/pdf');

        $this->post('/admin/profile', [
            'display_name' => 'Jegadeesh R',
            'professional_title' => 'Principal Software Architect',
            'professional_email' => 'contact@jeganjegadeesh.in',
            'is_available' => true,
            'profile_image' => $image,
            'resume_pdf' => $pdf,
        ])->assertSessionHasNoErrors();

        $profile = Profile::first();
        $this->assertSame('Jegadeesh R', $profile->display_name);
        $this->assertNotNull($profile->profile_image);
        $this->assertNotNull($profile->resume_pdf);
        $this->assertFileExists(public_path($profile->profile_image));
        $this->assertFileExists(public_path($profile->resume_pdf));

        $oldImage = $profile->profile_image;

        // Removing image should delete file from public/uploads
        $this->post('/admin/profile', [
            'display_name' => 'Jegadeesh R',
            'professional_title' => 'Principal Software Architect',
            'professional_email' => 'contact@jeganjegadeesh.in',
            'is_available' => true,
            'remove_profile_image' => true,
        ])->assertSessionHasNoErrors();

        $this->assertFileDoesNotExist(public_path($oldImage));
    }

    public function test_admin_project_crud_and_public_cache_invalidation(): void
    {
        $this->actingAs($this->admin);

        $thumb = UploadedFile::fake()->image('thumb.jpg', 600, 400);
        $gallery = UploadedFile::fake()->image('screen1.png', 800, 600);

        $this->post('/admin/projects', [
            'title' => 'Dynamic Cloud Console',
            'short_description' => 'Control plane built dynamically.',
            'is_featured' => true,
            'is_published' => true,
            'thumbnail' => $thumb,
            'screenshots' => [$gallery],
            'technologies' => ['Laravel', 'React'],
        ])->assertRedirect()->assertSessionHasNoErrors();

        $project = Project::where('title', 'Dynamic Cloud Console')->firstOrFail();
        $this->assertCount(1, $project->images);
        $this->assertCount(2, $project->technologies);

        // Public page reflects new project immediately (cache invalidated)
        $this->get('/')->assertSee('Dynamic Cloud Console');

        // Unpublish removes it from public page
        $this->patch("/admin/projects/{$project->id}/publish");
        $this->assertFalse($project->fresh()->is_published);
        $this->get('/')->assertDontSee('Dynamic Cloud Console');

        // Delete removes project and uploaded images
        $thumbPath = public_path($project->thumbnail);
        $this->delete("/admin/projects/{$project->id}");
        $this->assertDatabaseMissing('projects', ['id' => $project->id]);
        $this->assertFileDoesNotExist($thumbPath);
    }

    public function test_admin_can_manage_settings_and_messages(): void
    {
        $this->actingAs($this->admin);

        $msg = ContactMessage::create([
            'user_id' => $this->admin->id,
            'name' => 'Visitor',
            'email' => 'visitor@example.com',
            'subject' => 'Hello',
            'message' => 'Checking message management.',
            'is_read' => false,
        ]);

        $this->patch("/admin/messages/{$msg->id}/read");
        $this->assertTrue($msg->fresh()->is_read);

        $this->delete("/admin/messages/{$msg->id}");
        $this->assertDatabaseMissing('contact_messages', ['id' => $msg->id]);

        $this->post('/admin/settings', [
            'website_title' => 'Updated Brand',
            'theme_accent_color' => '#38BDF8',
            'design_template' => 'design_a',
            'qr_destination_url' => 'https://jeganjegadeesh.in',
        ])->assertRedirect()->assertSessionHasNoErrors();

        $this->get('/')->assertSee('#38BDF8', false);
    }

    public function test_admin_can_create_user_and_enforce_multi_user_isolation(): void
    {
        $this->actingAs($this->admin);

        // Admin creates a new user
        $this->post('/admin/users', [
            'name' => 'John Doe',
            'email' => 'john@example.com',
            'slug' => 'john-doe',
            'password' => 'Secret@1234',
            'role' => 'user',
            'is_active' => true,
            'is_primary' => false,
        ])->assertRedirect()->assertSessionHasNoErrors();

        $user = Admin::where('email', 'john@example.com')->firstOrFail();
        $this->assertSame('user', $user->role);
        $this->assertSame('john-doe', $user->slug);
        $this->assertDatabaseHas('website_settings', [
            'user_id' => $user->id,
            'design_template' => 'design_a',
        ]);

        // Admin creates a project on admin's own portfolio
        $adminProject = Project::where('user_id', $this->admin->id)->firstOrFail();

        // Switch to regular user
        $this->actingAs($user);

        // Regular user cannot access /admin/users or delete admin's project
        $this->get('/admin/users')->assertStatus(403);
        $this->delete("/admin/projects/{$adminProject->id}")->assertStatus(403);

        // Regular user adds their own project and updates design
        $this->post('/admin/projects', [
            'title' => 'Johns Personal App',
            'short_description' => 'Owned exclusively by John.',
            'is_published' => true,
        ])->assertRedirect()->assertSessionHasNoErrors();

        $this->patch('/admin/settings/design', [
            'design_template' => 'design_b',
        ])->assertRedirect()->assertSessionHasNoErrors();

        $this->get('/john-doe')
            ->assertStatus(200)
            ->assertSee('bg-white text-[#1A1A1A]', false)
            ->assertSee('Johns Personal App')
            ->assertDontSee($adminProject->title);

        $this->patch('/admin/settings/design', [
            'design_template' => 'non_existent_design',
        ])->assertSessionHasErrors('design_template');

        // Visitor sends contact message to John's slug endpoint
        $this->post('/john-doe/contact', [
            'name' => 'Client',
            'email' => 'client@example.com',
            'subject' => 'For John',
            'message' => 'Message routed specifically to John inbox.',
        ])->assertRedirect();

        $this->assertDatabaseHas('contact_messages', [
            'user_id' => $user->id,
            'subject' => 'For John',
        ]);
        $this->assertDatabaseMissing('contact_messages', [
            'user_id' => $this->admin->id,
            'subject' => 'For John',
        ]);
    }
}
