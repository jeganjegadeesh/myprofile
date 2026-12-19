<?php

namespace Database\Seeders;

use App\Models\AboutHighlight;
use App\Models\AboutSection;
use App\Models\AboutStatistic;
use App\Models\Admin;
use App\Models\Certification;
use App\Models\Education;
use App\Models\Experience;
use App\Models\ExperienceResponsibility;
use App\Models\ExperienceTechnology;
use App\Models\HeroSection;
use App\Models\Profile;
use App\Models\Project;
use App\Models\ProjectCategory;
use App\Models\ProjectTechnology;
use App\Models\Skill;
use App\Models\SkillCategory;
use App\Models\SocialLink;
use App\Models\WebsiteSetting;
use Illuminate\Database\Seeder;
use Illuminate\Support\Facades\Hash;

class DatabaseSeeder extends Seeder
{
    public function run(): void
    {
        $admin = Admin::updateOrCreate(
            ['email' => 'admin@portfolio.local'],
            [
                'name' => 'Portfolio Admin',
                'slug' => 'owner',
                'password' => Hash::make('Admin@123456'),
                'role' => Admin::ROLE_ADMIN,
                'is_active' => true,
                'is_primary' => true,
                'email_verified_at' => now(),
            ]
        );

        $userId = $admin->id;

        Profile::firstOrCreate(['user_id' => $userId], [
            'display_name' => 'Alex Mercer',
            'professional_title' => 'Full-Stack Software Engineer',
            'short_description' => 'Architecting resilient web platforms, mobile applications, and high-craft developer tools.',
            'professional_email' => 'hello@jeganjegadeesh.in',
            'phone_number' => '+91 90000 00000',
            'location' => 'Chennai, India',
            'availability_status' => 'Available for select projects',
            'is_available' => true,
        ]);

        HeroSection::firstOrCreate(['user_id' => $userId], [
            'main_heading' => 'Engineering Digital',
            'highlighted_heading' => 'Products That Scale',
            'subtitle' => 'Full-Stack Developer & Product Builder',
            'description' => 'Crafting fast, maintainable applications across Laravel, React, TypeScript, and cloud-native infrastructure—managed dynamically without touching code.',
            'primary_btn_label' => 'Explore Projects',
            'primary_btn_url' => '#projects',
            'secondary_btn_label' => 'Get In Touch',
            'secondary_btn_url' => '#contact',
            'show_social_links' => true,
        ]);

        $about = AboutSection::firstOrCreate(['user_id' => $userId], [
            'section_title' => 'About Me',
            'introduction' => 'Turning complex business workflows into crisp, dependable software.',
            'description' => "I specialize in end-to-end product engineering—from database modeling and secure backend APIs to responsive, accessible interfaces.\n\nEvery piece of content you see on this portfolio is driven dynamically by a built-in content management system.",
            'is_visible' => true,
        ]);

        if (AboutHighlight::where('user_id', $userId)->count() === 0) {
            $highlights = [
                ['title' => 'Architecture First', 'description' => 'Clean schemas, predictable state, and zero-bloat deployments.', 'icon' => 'Layers', 'display_order' => 1],
                ['title' => 'Performance & SEO', 'description' => 'Server-rendered metadata, lazy media, and sub-second page loads.', 'icon' => 'Zap', 'display_order' => 2],
                ['title' => 'Security Minded', 'description' => 'Strict validation, CSRF protection, and sanitized media pipelines.', 'icon' => 'ShieldCheck', 'display_order' => 3],
            ];
            foreach ($highlights as $item) {
                $about->highlights()->create($item + ['user_id' => $userId, 'is_visible' => true]);
            }
        }

        if (AboutStatistic::where('user_id', $userId)->count() === 0) {
            $stats = [
                ['label' => 'Years Experience', 'value' => '5', 'suffix' => '+', 'display_order' => 1],
                ['label' => 'Shipped Projects', 'value' => '24', 'suffix' => '+', 'display_order' => 2],
                ['label' => 'Client Satisfaction', 'value' => '99', 'suffix' => '%', 'display_order' => 3],
                ['label' => 'Open Source Commits', 'value' => '850', 'suffix' => '+', 'display_order' => 4],
            ];
            foreach ($stats as $stat) {
                $about->statistics()->create($stat + ['user_id' => $userId, 'is_visible' => true]);
            }
        }

        if (SkillCategory::where('user_id', $userId)->count() === 0) {
            $categories = [
                [
                    'name' => 'Frontend Development',
                    'slug' => 'frontend-development',
                    'description' => 'Reactive interfaces with strict typing and fluid motion.',
                    'display_order' => 1,
                    'skills' => [
                        ['name' => 'React', 'icon' => 'Atom', 'proficiency' => 95, 'display_order' => 1],
                        ['name' => 'TypeScript', 'icon' => 'FileCode2', 'proficiency' => 92, 'display_order' => 2],
                        ['name' => 'Tailwind CSS', 'icon' => 'Palette', 'proficiency' => 94, 'display_order' => 3],
                        ['name' => 'Framer Motion', 'icon' => 'Sparkles', 'proficiency' => 86, 'display_order' => 4],
                    ],
                ],
                [
                    'name' => 'Backend Development',
                    'slug' => 'backend-development',
                    'description' => 'Secure APIs, auth systems, and server-side rendering.',
                    'display_order' => 2,
                    'skills' => [
                        ['name' => 'Laravel', 'icon' => 'Server', 'proficiency' => 94, 'display_order' => 1],
                        ['name' => 'PHP 8.2+', 'icon' => 'Code2', 'proficiency' => 92, 'display_order' => 2],
                        ['name' => 'Inertia.js', 'icon' => 'Workflow', 'proficiency' => 90, 'display_order' => 3],
                        ['name' => 'REST APIs', 'icon' => 'Globe', 'proficiency' => 93, 'display_order' => 4],
                    ],
                ],
                [
                    'name' => 'Database & Tools',
                    'slug' => 'database-and-tools',
                    'description' => 'Relational modeling, caching, and production tooling.',
                    'display_order' => 3,
                    'skills' => [
                        ['name' => 'MariaDB / MySQL', 'icon' => 'Database', 'proficiency' => 90, 'display_order' => 1],
                        ['name' => 'Git & CI/CD', 'icon' => 'GitBranch', 'proficiency' => 89, 'display_order' => 2],
                        ['name' => 'Vite', 'icon' => 'Zap', 'proficiency' => 88, 'display_order' => 3],
                        ['name' => 'Docker', 'icon' => 'Box', 'proficiency' => 80, 'display_order' => 4],
                    ],
                ],
            ];

            foreach ($categories as $catData) {
                $skills = $catData['skills'];
                unset($catData['skills']);
                $category = SkillCategory::create($catData + ['user_id' => $userId, 'is_active' => true]);
                foreach ($skills as $skill) {
                    $category->skills()->create($skill + ['user_id' => $userId, 'icon_type' => 'lucide', 'is_active' => true]);
                }
            }
        }

        if (ProjectCategory::where('user_id', $userId)->count() === 0) {
            $webCat = ProjectCategory::create(['user_id' => $userId, 'name' => 'Web Platforms', 'slug' => 'web-platforms', 'display_order' => 1, 'is_active' => true]);
            $saasCat = ProjectCategory::create(['user_id' => $userId, 'name' => 'SaaS & Dashboards', 'slug' => 'saas-dashboards', 'display_order' => 2, 'is_active' => true]);
            $mobileCat = ProjectCategory::create(['user_id' => $userId, 'name' => 'Mobile Apps', 'slug' => 'mobile-apps', 'display_order' => 3, 'is_active' => true]);

            $projects = [
                [
                    'project_category_id' => $saasCat->id,
                    'title' => 'PulseOps Telemetry Suite',
                    'slug' => 'pulseops-telemetry-suite',
                    'short_description' => 'Real-time infrastructure monitoring dashboard with alert routing and incident timelines.',
                    'detailed_description' => "Built a multi-tenant operations workspace designed for engineering teams to track uptime, latency percentiles, and automated incident playbooks.\n\nIncludes role-based access control, webhook ingestion pipelines, and exportable SLA reports.",
                    'github_url' => 'https://github.com/example/pulseops',
                    'live_url' => 'https://example.com/pulseops',
                    'is_featured' => true,
                    'is_published' => true,
                    'display_order' => 1,
                    'technologies' => ['Laravel', 'React', 'TypeScript', 'MariaDB', 'Tailwind CSS'],
                ],
                [
                    'project_category_id' => $webCat->id,
                    'title' => 'CommerceCore Headless Store',
                    'slug' => 'commercecore-headless-store',
                    'short_description' => 'High-conversion storefront engine with dynamic inventory, coupons, and instant search.',
                    'detailed_description' => 'Engineered a modular e-commerce platform capable of handling flash-sale traffic spikes with cached catalog queries and optimistic cart updates.',
                    'github_url' => 'https://github.com/example/commercecore',
                    'live_url' => 'https://example.com/commercecore',
                    'is_featured' => true,
                    'is_published' => true,
                    'display_order' => 2,
                    'technologies' => ['PHP 8.2', 'Inertia.js', 'MySQL', 'Vite'],
                ],
                [
                    'project_category_id' => $mobileCat->id,
                    'title' => 'FieldSync Offline Companion',
                    'slug' => 'fieldsync-offline-companion',
                    'short_description' => 'Offline-first inspection companion app with conflict-safe background sync.',
                    'detailed_description' => 'Designed for field technicians working in low-connectivity environments, queueing structured checklists and compressed photo evidence locally until connectivity resumes.',
                    'github_url' => 'https://github.com/example/fieldsync',
                    'live_url' => null,
                    'is_featured' => false,
                    'is_published' => true,
                    'display_order' => 3,
                    'technologies' => ['React Native', 'TypeScript', 'Laravel API', 'SQLite'],
                ],
            ];

            foreach ($projects as $pData) {
                $techs = $pData['technologies'];
                unset($pData['technologies']);
                $project = Project::create($pData + ['user_id' => $userId]);
                foreach ($techs as $index => $tech) {
                    ProjectTechnology::create([
                        'project_id' => $project->id,
                        'name' => $tech,
                        'display_order' => $index + 1,
                    ]);
                }
            }
        }

        if (Experience::where('user_id', $userId)->count() === 0) {
            $exp1 = Experience::create([
                'user_id' => $userId,
                'company_name' => 'Vertex Digital Labs',
                'job_title' => 'Senior Full-Stack Engineer',
                'employment_type' => 'Full-time',
                'start_date' => '2023-04-01',
                'end_date' => null,
                'is_current' => true,
                'description' => 'Leading architecture and delivery of client-facing SaaS portals and internal developer platforms.',
                'display_order' => 1,
                'is_visible' => true,
            ]);
            foreach (['Architected modular Laravel + React applications serving 50k+ monthly active users.', 'Reduced database query latency by 45% through indexing and query caching.', 'Mentored junior engineers on TypeScript strictness and automated testing.'] as $i => $resp) {
                ExperienceResponsibility::create(['experience_id' => $exp1->id, 'responsibility' => $resp, 'display_order' => $i + 1]);
            }
            foreach (['Laravel', 'React', 'TypeScript', 'MariaDB', 'Tailwind CSS'] as $i => $tech) {
                ExperienceTechnology::create(['experience_id' => $exp1->id, 'name' => $tech, 'display_order' => $i + 1]);
            }

            $exp2 = Experience::create([
                'user_id' => $userId,
                'company_name' => 'Northstar Interactive',
                'job_title' => 'Software Developer',
                'employment_type' => 'Full-time',
                'start_date' => '2021-01-15',
                'end_date' => '2023-03-20',
                'is_current' => false,
                'description' => 'Built custom CMS platforms, payment integrations, and responsive marketing properties.',
                'display_order' => 2,
                'is_visible' => true,
            ]);
            foreach (['Delivered 12+ production client web apps on shared and cloud hosting environments.', 'Implemented automated SEO metadata, sitemaps, and SMTP transactional workflows.'] as $i => $resp) {
                ExperienceResponsibility::create(['experience_id' => $exp2->id, 'responsibility' => $resp, 'display_order' => $i + 1]);
            }
            foreach (['PHP', 'Laravel', 'JavaScript', 'MySQL'] as $i => $tech) {
                ExperienceTechnology::create(['experience_id' => $exp2->id, 'name' => $tech, 'display_order' => $i + 1]);
            }
        }

        if (Education::where('user_id', $userId)->count() === 0) {
            Education::create([
                'user_id' => $userId,
                'institution_name' => 'Anna University',
                'qualification' => 'B.E. Computer Science & Engineering',
                'field_of_study' => 'Computer Science',
                'start_year' => '2017',
                'completion_year' => '2021',
                'grade' => '8.7 CGPA',
                'description' => 'Focused on distributed systems, database architecture, and software engineering.',
                'display_order' => 1,
                'is_visible' => true,
            ]);
        }

        if (Certification::where('user_id', $userId)->count() === 0) {
            Certification::create([
                'user_id' => $userId,
                'name' => 'AWS Certified Developer – Associate',
                'issuing_organization' => 'Amazon Web Services',
                'issue_date' => '2024-06-15',
                'expiry_date' => '2027-06-15',
                'credential_url' => 'https://aws.amazon.com/verification',
                'description' => 'Cloud-native application development, IAM security, and serverless workflows.',
                'display_order' => 1,
                'is_visible' => true,
            ]);
        }

        if (SocialLink::where('user_id', $userId)->count() === 0) {
            $socials = [
                ['platform_name' => 'GitHub', 'url' => 'https://github.com', 'icon' => 'Github', 'display_order' => 1],
                ['platform_name' => 'LinkedIn', 'url' => 'https://linkedin.com', 'icon' => 'Linkedin', 'display_order' => 2],
                ['platform_name' => 'X / Twitter', 'url' => 'https://x.com', 'icon' => 'Twitter', 'display_order' => 3],
            ];
            foreach ($socials as $social) {
                SocialLink::create($social + ['user_id' => $userId, 'is_visible' => true]);
            }
        }

        WebsiteSetting::firstOrCreate(['user_id' => $userId], [
            'website_title' => 'Jegadeesh Portfolio',
            'website_description' => 'Dynamic Personal Portfolio & Engineering Showcase.',
            'theme_accent_color' => '#C5F467',
            'design_template' => WebsiteSetting::DEFAULT_DESIGN,
            'seo_title' => 'Alex Mercer — Full-Stack Software Engineer',
            'seo_description' => 'Explore projects, engineering experience, technical skills, and credentials.',
            'contact_heading' => "Let's Build Something Meaningful",
            'contact_description' => 'Have a project in mind, a technical challenge, or an opportunity to discuss? Send a direct message below.',
            'contact_email' => 'hello@jeganjegadeesh.in',
            'footer_text' => 'Crafted dynamically via the integrated portfolio CMS.',
            'copyright_text' => '© ' . date('Y') . ' Portfolio. All rights reserved.',
            'section_config' => WebsiteSetting::defaultSectionConfig(),
            'qr_destination_url' => 'https://jeganjegadeesh.in',
        ]);
    }
}
