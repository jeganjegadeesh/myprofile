<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class Education extends Model
{
    protected $table = 'education';

    protected $fillable = [
        'user_id',
        'institution_name',
        'qualification',
        'field_of_study',
        'start_year',
        'completion_year',
        'grade',
        'institution_logo',
        'description',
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
}
