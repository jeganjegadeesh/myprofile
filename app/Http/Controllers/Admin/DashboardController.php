<?php

namespace App\Http\Controllers\Admin;

use App\Http\Controllers\Controller;
use App\Models\Certification;
use App\Models\ContactMessage;
use App\Models\Education;
use App\Models\Experience;
use App\Models\Project;
use App\Models\Skill;
use App\Models\SocialLink;
use Inertia\Inertia;
use Inertia\Response;

class DashboardController extends Controller
{
    public function index(): Response
    {
        $totalProjects = Project::count();
        $publishedProjects = Project::where('is_published', true)->count();

        $totalSkills = Skill::count();
        $activeSkills = Skill::where('is_active', true)->count();

        $totalExperiences = Experience::count();
        $visibleExperiences = Experience::where('is_visible', true)->count();

        $totalEducation = Education::count();
        $totalCertifications = Certification::count();
        $totalMessages = ContactMessage::count();
        $unreadMessages = ContactMessage::where('is_read', false)->count();
        $totalSocialLinks = SocialLink::count();

        $recentMessages = ContactMessage::latest()->take(5)->get();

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
            ],
            'recentMessages' => $recentMessages,
        ]);
    }
}
