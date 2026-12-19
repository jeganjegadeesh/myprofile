<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\HasMany;

class AboutSection extends Model
{
    protected $table = 'about_sections';

    protected $fillable = [
        'user_id',
        'section_title',
        'introduction',
        'description',
        'about_image',
        'is_visible',
    ];

    protected function casts(): array
    {
        return [
            'is_visible' => 'boolean',
        ];
    }

    public function highlights(): HasMany
    {
        return $this->hasMany(AboutHighlight::class)->orderBy('display_order');
    }

    public function statistics(): HasMany
    {
        return $this->hasMany(AboutStatistic::class)->orderBy('display_order');
    }
}
