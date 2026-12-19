<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class Profile extends Model
{
    protected $table = 'profile';

    protected $fillable = [
        'user_id',
        'display_name',
        'professional_title',
        'profile_image',
        'short_description',
        'professional_email',
        'phone_number',
        'location',
        'resume_pdf',
        'availability_status',
        'is_available',
    ];

    protected function casts(): array
    {
        return [
            'is_available' => 'boolean',
        ];
    }
}
