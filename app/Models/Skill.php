<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;

class Skill extends Model
{
    protected $table = 'skills';

    protected $fillable = [
        'user_id',
        'skill_category_id',
        'name',
        'icon',
        'icon_type',
        'proficiency',
        'display_order',
        'is_active',
    ];

    protected function casts(): array
    {
        return [
            'proficiency' => 'integer',
            'display_order' => 'integer',
            'is_active' => 'boolean',
        ];
    }

    public function category(): BelongsTo
    {
        return $this->belongsTo(SkillCategory::class, 'skill_category_id');
    }
}
