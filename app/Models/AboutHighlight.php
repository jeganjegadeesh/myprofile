<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;

class AboutHighlight extends Model
{
    protected $table = 'about_highlights';

    protected $fillable = [
        'user_id',
        'about_section_id',
        'title',
        'description',
        'icon',
        'display_order',
        'is_visible',
    ];

    protected function casts(): array
    {
        return [
            'display_order' => 'integer',
            'is_visible' => 'boolean',
        ];
    }

    public function aboutSection(): BelongsTo
    {
        return $this->belongsTo(AboutSection::class);
    }
}
