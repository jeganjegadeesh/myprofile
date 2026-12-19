<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    /**
     * @var list<string>
     */
    private array $ownedTables = [
        'profile',
        'hero_sections',
        'about_sections',
        'about_highlights',
        'about_statistics',
        'website_settings',
        'skill_categories',
        'skills',
        'project_categories',
        'projects',
        'experiences',
        'education',
        'certifications',
        'social_links',
        'contact_messages',
    ];

    public function up(): void
    {
        Schema::table('admins', function (Blueprint $table) {
            $table->string('slug', 100)->nullable()->unique()->after('email');
            $table->string('role', 20)->default('user')->after('password')->index();
            $table->boolean('is_active')->default(true)->after('role');
            $table->boolean('is_primary')->default(false)->after('is_active')->index();
        });

        // Promote first existing admin (if any) to platform super admin & primary portfolio
        $firstAdminId = DB::table('admins')->orderBy('id')->value('id');
        if ($firstAdminId) {
            DB::table('admins')->where('id', $firstAdminId)->update([
                'slug' => 'owner',
                'role' => 'admin',
                'is_active' => true,
                'is_primary' => true,
            ]);
        }

        foreach ($this->ownedTables as $tableName) {
            Schema::table($tableName, function (Blueprint $table) {
                $table->foreignId('user_id')
                    ->nullable()
                    ->after('id')
                    ->constrained('admins')
                    ->cascadeOnDelete();
            });

            if ($firstAdminId) {
                DB::table($tableName)->whereNull('user_id')->update(['user_id' => $firstAdminId]);
            }
        }

        Schema::table('website_settings', function (Blueprint $table) {
            $table->string('design_template', 40)->default('design_a')->after('theme_accent_color');
        });

        // Scope slugs per user instead of globally across all users
        Schema::table('skill_categories', function (Blueprint $table) {
            $table->dropUnique(['slug']);
            $table->unique(['user_id', 'slug']);
        });

        Schema::table('project_categories', function (Blueprint $table) {
            $table->dropUnique(['slug']);
            $table->unique(['user_id', 'slug']);
        });

        Schema::table('projects', function (Blueprint $table) {
            $table->dropUnique(['slug']);
            $table->unique(['user_id', 'slug']);
        });
    }

    public function down(): void
    {
        Schema::table('projects', function (Blueprint $table) {
            $table->dropUnique(['user_id', 'slug']);
            $table->unique('slug');
        });

        Schema::table('project_categories', function (Blueprint $table) {
            $table->dropUnique(['user_id', 'slug']);
            $table->unique('slug');
        });

        Schema::table('skill_categories', function (Blueprint $table) {
            $table->dropUnique(['user_id', 'slug']);
            $table->unique('slug');
        });

        Schema::table('website_settings', function (Blueprint $table) {
            $table->dropColumn('design_template');
        });

        foreach ($this->ownedTables as $tableName) {
            Schema::table($tableName, function (Blueprint $table) {
                $table->dropConstrainedForeignId('user_id');
            });
        }

        Schema::table('admins', function (Blueprint $table) {
            $table->dropUnique(['slug']);
            $table->dropColumn(['slug', 'role', 'is_active', 'is_primary']);
        });
    }
};
