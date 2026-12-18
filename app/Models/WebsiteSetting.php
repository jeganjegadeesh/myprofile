<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class WebsiteSetting extends Model
{
    protected $table = 'website_settings';

    protected $fillable = [
        'website_title',
        'website_description',
        'logo',
        'favicon',
        'theme_accent_color',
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
}
