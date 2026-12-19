<?php

namespace Tests\Feature;

use App\Mail\ContactMessageNotification;
use App\Models\Admin;
use App\Models\Project;
use App\Models\WebsiteSetting;
use Database\Seeders\DatabaseSeeder;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Illuminate\Support\Facades\Mail;
use Inertia\Testing\AssertableInertia as Assert;
use Tests\TestCase;

class PublicPortfolioTest extends TestCase
{
    use RefreshDatabase;

    protected function setUp(): void
    {
        parent::setUp();
        $this->seed(DatabaseSeeder::class);
    }

    public function test_public_home_renders_dynamic_portfolio_and_hides_drafts(): void
    {
        Project::create([
            'user_id' => Admin::firstOrFail()->id,
            'title' => 'Secret Unpublished Draft',
            'slug' => 'secret-unpublished-draft',
            'short_description' => 'Should never be visible publicly.',
            'is_featured' => false,
            'is_published' => false,
            'display_order' => 99,
        ]);

        $response = $this->get('/');

        $response->assertStatus(200);
        $response->assertInertia(fn (Assert $page) => $page
            ->component('Home')
            ->has('portfolio.profile')
            ->has('portfolio.hero')
            ->has('portfolio.about')
            ->has('portfolio.projects', 3)
            ->where('portfolio.projects', fn ($projects) => collect($projects)->pluck('title')->doesntContain('Secret Unpublished Draft'))
        );
    }

    public function test_server_renders_dynamic_seo_metadata_sitemap_and_robots(): void
    {
        $settings = WebsiteSetting::first();
        $settings->update([
            'seo_title' => 'Custom SEO Title Check',
            'seo_description' => 'Custom SEO Description Check',
        ]);

        $home = $this->get('/');
        $home->assertStatus(200);
        $home->assertSee('Custom SEO Title Check', false);
        $home->assertSee('Custom SEO Description Check', false);

        $sitemap = $this->get('/sitemap.xml');
        $sitemap->assertStatus(200);
        $sitemap->assertHeader('Content-Type', 'application/xml; charset=UTF-8');
        $sitemap->assertSee('<urlset', false);

        $robots = $this->get('/robots.txt');
        $robots->assertStatus(200);
        $robots->assertSee('Disallow: /admin');
    }

    public function test_contact_form_persists_message_and_sends_notification(): void
    {
        Mail::fake();

        $response = $this->post('/contact', [
            'name' => 'Jane Doe',
            'email' => 'jane@example.com',
            'subject' => 'Project Inquiry',
            'message' => 'Hello, I would like to collaborate on a web platform.',
            'website' => '',
        ]);

        $response->assertRedirect();
        $this->assertDatabaseHas('contact_messages', [
            'email' => 'jane@example.com',
            'subject' => 'Project Inquiry',
            'is_read' => false,
        ]);

        Mail::assertSent(ContactMessageNotification::class);
    }

    public function test_contact_honeypot_blocks_spam_silently(): void
    {
        Mail::fake();

        $response = $this->post('/contact', [
            'name' => 'Spam Bot',
            'email' => 'bot@spam.test',
            'subject' => 'Buy Now',
            'message' => 'Spam payload that should be ignored.',
            'website' => 'https://spam.example.com',
        ]);

        $response->assertRedirect();
        $this->assertDatabaseMissing('contact_messages', [
            'email' => 'bot@spam.test',
        ]);
        Mail::assertNothingSent();
    }
}
