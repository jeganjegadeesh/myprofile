<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        Schema::create('profile', function (Blueprint $table) {
            $table->id();
            $table->string('display_name');
            $table->string('professional_title');
            $table->string('profile_image')->nullable();
            $table->text('short_description')->nullable();
            $table->string('professional_email', 190);
            $table->string('phone_number', 40)->nullable();
            $table->string('location')->nullable();
            $table->string('resume_pdf')->nullable();
            $table->string('availability_status')->nullable();
            $table->boolean('is_available')->default(true);
            $table->timestamps();
        });

        Schema::create('hero_sections', function (Blueprint $table) {
            $table->id();
            $table->string('main_heading');
            $table->string('highlighted_heading')->nullable();
            $table->string('subtitle')->nullable();
            $table->text('description')->nullable();
            $table->string('hero_image')->nullable();
            $table->string('primary_btn_label')->nullable();
            $table->string('primary_btn_url')->nullable();
            $table->string('secondary_btn_label')->nullable();
            $table->string('secondary_btn_url')->nullable();
            $table->boolean('show_social_links')->default(true);
            $table->timestamps();
        });

        Schema::create('about_sections', function (Blueprint $table) {
            $table->id();
            $table->string('section_title')->default('About Me');
            $table->text('introduction')->nullable();
            $table->longText('description')->nullable();
            $table->string('about_image')->nullable();
            $table->boolean('is_visible')->default(true);
            $table->timestamps();
        });

        Schema::create('about_highlights', function (Blueprint $table) {
            $table->id();
            $table->foreignId('about_section_id')->nullable()->constrained('about_sections')->cascadeOnDelete();
            $table->string('title');
            $table->text('description')->nullable();
            $table->string('icon', 60)->nullable();
            $table->unsignedInteger('display_order')->default(0)->index();
            $table->boolean('is_visible')->default(true);
            $table->timestamps();
        });

        Schema::create('about_statistics', function (Blueprint $table) {
            $table->id();
            $table->foreignId('about_section_id')->nullable()->constrained('about_sections')->cascadeOnDelete();
            $table->string('label');
            $table->string('value', 40);
            $table->string('suffix', 16)->nullable();
            $table->unsignedInteger('display_order')->default(0)->index();
            $table->boolean('is_visible')->default(true);
            $table->timestamps();
        });

        Schema::create('website_settings', function (Blueprint $table) {
            $table->id();
            $table->string('website_title');
            $table->text('website_description')->nullable();
            $table->string('logo')->nullable();
            $table->string('favicon')->nullable();
            $table->string('theme_accent_color', 20)->default('#C5F467');
            $table->string('seo_title')->nullable();
            $table->text('seo_description')->nullable();
            $table->string('og_image')->nullable();
            $table->string('contact_heading')->nullable();
            $table->text('contact_description')->nullable();
            $table->string('contact_email', 190)->nullable();
            $table->text('footer_text')->nullable();
            $table->string('copyright_text')->nullable();
            $table->json('section_config')->nullable();
            $table->string('qr_destination_url')->nullable();
            $table->timestamps();
        });
    }

    public function down(): void
    {
        Schema::dropIfExists('website_settings');
        Schema::dropIfExists('about_statistics');
        Schema::dropIfExists('about_highlights');
        Schema::dropIfExists('about_sections');
        Schema::dropIfExists('hero_sections');
        Schema::dropIfExists('profile');
    }
};
