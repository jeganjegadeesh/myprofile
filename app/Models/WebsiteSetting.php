<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class WebsiteSetting extends Model
{
    public const DEFAULT_DESIGN = 'design_a';

    protected $table = 'website_settings';

    protected $fillable = [
        'user_id',
        'website_title',
        'website_description',
        'logo',
        'favicon',
        'theme_accent_color',
        'design_template',
        'seo_title',
        'seo_description',
        'og_image',
        'contact_heading',
        'contact_description',
        'contact_email',
        'footer_text',
        'copyright_text',
        'section_config',
        'qr_destination_url',
    ];

    protected function casts(): array
    {
        return [
            'section_config' => 'array',
        ];
    }

    /**
     * Canonical section ordering and visibility defaults.
     *
     * @return list<array{key: string, label: string, visible: bool}>
     */
    public static function defaultSectionConfig(): array
    {
        return [
            ['key' => 'hero', 'label' => 'Home', 'visible' => true],
            ['key' => 'about', 'label' => 'About', 'visible' => true],
            ['key' => 'skills', 'label' => 'Skills', 'visible' => true],
            ['key' => 'projects', 'label' => 'Projects', 'visible' => true],
            ['key' => 'experience', 'label' => 'Experience', 'visible' => true],
            ['key' => 'education', 'label' => 'Credentials', 'visible' => true],
            ['key' => 'contact', 'label' => 'Contact', 'visible' => true],
        ];
    }

    /**
     * Registry of supported frontend portfolio designs.
     *
     * @return list<array{key: string, name: string, description: string, badge: string}>
     */
    public static function availableDesigns(): array
    {
        return [
            [
                'key' => 'design_a',
                'name' => 'Design A — Creative Dark Premium',
                'description' => 'Modern dark canvas (#101114 / #191B20) with vibrant neon highlights, interactive project modal, and QR footer.',
                'badge' => 'Default',
            ],
            [
                'key' => 'design_b',
                'name' => 'Design B — Cohesion Light Editorial',
                'description' => 'Crisp light canvas (#FFFFFF) with Public Sans + PT Serif typography, periwinkle halo frames, 3D stack flip cards, and sticky sections.',
                'badge' => 'New',
            ],
        ];
    }
}
