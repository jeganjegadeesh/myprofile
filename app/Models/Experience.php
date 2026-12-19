<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\HasMany;

class Experience extends Model
{
    protected $table = 'experiences';

    protected $fillable = [
        'user_id',
        'company_name',
        'job_title',
        'employment_type',
        'start_date',
        'end_date',
        'is_current',
        'description',
        'company_logo',
        'display_order',
        'is_visible',
    ];

    protected function casts(): array
    {
        return [
            'start_date' => 'date:Y-m-d',
            'end_date' => 'date:Y-m-d',
            'is_current' => 'boolean',
            'display_order' => 'integer',
            'is_visible' => 'boolean',
        ];
    }

    public function responsibilities(): HasMany
    {
        return $this->hasMany(ExperienceResponsibility::class)->orderBy('display_order');
    }

    public function technologies(): HasMany
    {
        return $this->hasMany(ExperienceTechnology::class)->orderBy('display_order');
    }
}
