<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class HeroSection extends Model
{
    protected $table = 'hero_sections';

    protected $fillable = [
        'user_id',
        'main_heading',
        'highlighted_heading',
        'subtitle',
        'description',
        'hero_image',
        'primary_btn_label',
        'primary_btn_url',
        'secondary_btn_label',
        'secondary_btn_url',
        'show_social_links',
    ];

    protected function casts(): array
    {
        return [
            'show_social_links' => 'boolean',
        ];
    }
}
