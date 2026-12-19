<?php

namespace App\Http\Controllers\Admin;

use App\Http\Controllers\Controller;
use App\Models\Admin;
use App\Models\Certification;
use App\Models\ContactMessage;
use App\Models\Education;
use App\Models\Experience;
use App\Models\Project;
use App\Models\Skill;
use App\Models\SocialLink;
use App\Models\WebsiteSetting;
use Illuminate\Http\Request;
use Inertia\Inertia;
use Inertia\Response;

class DashboardController extends Controller
{
    public function index(Request $request): Response
    {
        $user = $request->user();
        $userId = $user->id;

        $totalProjects = Project::where('user_id', $userId)->count();
        $publishedProjects = Project::where('user_id', $userId)->where('is_published', true)->count();

        $totalSkills = Skill::where('user_id', $userId)->count();
        $activeSkills = Skill::where('user_id', $userId)->where('is_active', true)->count();

        $totalExperiences = Experience::where('user_id', $userId)->count();
        $visibleExperiences = Experience::where('user_id', $userId)->where('is_visible', true)->count();

        $totalEducation = Education::where('user_id', $userId)->count();
        $totalCertifications = Certification::where('user_id', $userId)->count();
        $totalMessages = ContactMessage::where('user_id', $userId)->count();
        $unreadMessages = ContactMessage::where('user_id', $userId)->where('is_read', false)->count();
        $totalSocialLinks = SocialLink::where('user_id', $userId)->count();

        $recentMessages = ContactMessage::where('user_id', $userId)->latest()->take(5)->get();
        $settings = WebsiteSetting::where('user_id', $userId)->first();

        return Inertia::render('Admin/Dashboard', [
            'stats' => [
                'total_projects' => $totalProjects,
                'published_projects' => $publishedProjects,
                'draft_projects' => $totalProjects - $publishedProjects,
                'total_skills' => $totalSkills,
                'active_skills' => $activeSkills,
                'total_experiences' => $totalExperiences,
                'visible_experiences' => $visibleExperiences,
                'total_education' => $totalEducation,
                'total_certifications' => $totalCertifications,
                'total_messages' => $totalMessages,
                'unread_messages' => $unreadMessages,
                'total_social_links' => $totalSocialLinks,
                'total_users' => $user->isAdmin() ? Admin::count() : null,
            ],
            'recentMessages' => $recentMessages,
            'currentDesign' => $settings?->design_template ?: WebsiteSetting::DEFAULT_DESIGN,
            'availableDesigns' => WebsiteSetting::availableDesigns(),
            'publicUrl' => $user->is_primary ? url('/') : url('/' . $user->slug),
        ]);
    }
}
