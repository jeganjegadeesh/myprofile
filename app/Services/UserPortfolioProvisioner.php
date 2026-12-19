<?php

namespace App\Services;

use App\Models\AboutSection;
use App\Models\Admin;
use App\Models\HeroSection;
use App\Models\Profile;
use App\Models\WebsiteSetting;

class UserPortfolioProvisioner
{
    /**
     * Create starter singleton records for a newly created user so their CMS and public URL work immediately.
     */
    public function provision(Admin $user): void
    {
        $publicUrl = $user->is_primary ? url('/') : url('/' . $user->slug);

        Profile::firstOrCreate(
            ['user_id' => $user->id],
            [
                'display_name' => $user->name,
                'professional_title' => 'Software Engineer',
                'short_description' => 'Building modern digital products.',
                'professional_email' => $user->email,
                'availability_status' => 'Open to opportunities',
                'is_available' => true,
            ]
        );

        HeroSection::firstOrCreate(
            ['user_id' => $user->id],
            [
                'main_heading' => "Hi, I'm {$user->name}",
                'highlighted_heading' => 'Building Digital Experiences',
                'subtitle' => 'Portfolio',
                'description' => 'Update this hero section anytime from your dashboard.',
                'primary_btn_label' => 'View Projects',
                'primary_btn_url' => '#projects',
                'secondary_btn_label' => 'Contact Me',
                'secondary_btn_url' => '#contact',
                'show_social_links' => true,
            ]
        );

        AboutSection::firstOrCreate(
            ['user_id' => $user->id],
            [
                'section_title' => 'About Me',
                'introduction' => "Welcome to {$user->name}'s portfolio.",
                'description' => 'Add your biography, highlights, and career statistics in the About module.',
                'is_visible' => true,
            ]
        );

        WebsiteSetting::firstOrCreate(
            ['user_id' => $user->id],
            [
                'website_title' => "{$user->name} Portfolio",
                'website_description' => "{$user->name}'s personal portfolio.",
                'theme_accent_color' => '#C5F467',
                'design_template' => WebsiteSetting::DEFAULT_DESIGN,
                'seo_title' => "{$user->name} — Portfolio",
                'seo_description' => "Explore {$user->name}'s work, skills, and experience.",
                'contact_heading' => "Let's Connect",
                'contact_description' => 'Send a direct message using the form below.',
                'contact_email' => $user->email,
                'footer_text' => "Managed dynamically by {$user->name}.",
                'copyright_text' => '© ' . date('Y') . " {$user->name}. All rights reserved.",
                'section_config' => WebsiteSetting::defaultSectionConfig(),
                'qr_destination_url' => $publicUrl,
            ]
        );
    }
}
