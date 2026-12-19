<?php

use App\Http\Controllers\Admin\AboutController;
use App\Http\Controllers\Admin\AuthController;
use App\Http\Controllers\Admin\CertificationController;
use App\Http\Controllers\Admin\ContactMessageController;
use App\Http\Controllers\Admin\DashboardController;
use App\Http\Controllers\Admin\EducationController;
use App\Http\Controllers\Admin\ExperienceController;
use App\Http\Controllers\Admin\HeroController;
use App\Http\Controllers\Admin\ProfileController;
use App\Http\Controllers\Admin\ProjectController;
use App\Http\Controllers\Admin\SkillController;
use App\Http\Controllers\Admin\SocialLinkController;
use App\Http\Controllers\Admin\UserController;
use App\Http\Controllers\Admin\WebsiteSettingController;
use Illuminate\Support\Facades\Route;

Route::prefix('admin')->name('admin.')->group(function () {
    Route::middleware('guest')->group(function () {
        Route::get('/login', [AuthController::class, 'showLogin'])->name('login');
        Route::post('/login', [AuthController::class, 'login'])->name('login.attempt');
    });

    Route::middleware('auth')->group(function () {
        Route::post('/logout', [AuthController::class, 'logout'])->name('logout');
        Route::post('/password', [AuthController::class, 'updatePassword'])->name('password.update');

        Route::get('/', [DashboardController::class, 'index'])->name('dashboard');

        // Super Admin: User Management
        Route::middleware('admin.role')->group(function () {
            Route::get('/users', [UserController::class, 'index'])->name('users.index');
            Route::post('/users', [UserController::class, 'store'])->name('users.store');
            Route::put('/users/{user}', [UserController::class, 'update'])->name('users.update');
            Route::delete('/users/{user}', [UserController::class, 'destroy'])->name('users.destroy');
        });

        // Profile
        Route::get('/profile', [ProfileController::class, 'edit'])->name('profile.edit');
        Route::post('/profile', [ProfileController::class, 'update'])->name('profile.update');

        // Hero
        Route::get('/hero', [HeroController::class, 'edit'])->name('hero.edit');
        Route::post('/hero', [HeroController::class, 'update'])->name('hero.update');

        // About
        Route::get('/about', [AboutController::class, 'edit'])->name('about.edit');
        Route::post('/about', [AboutController::class, 'update'])->name('about.update');
        Route::post('/about/highlights', [AboutController::class, 'storeHighlight'])->name('about.highlights.store');
        Route::post('/about/highlights/reorder', [AboutController::class, 'reorderHighlights'])->name('about.highlights.reorder');
        Route::put('/about/highlights/{highlight}', [AboutController::class, 'updateHighlight'])->name('about.highlights.update');
        Route::delete('/about/highlights/{highlight}', [AboutController::class, 'destroyHighlight'])->name('about.highlights.destroy');
        Route::post('/about/statistics', [AboutController::class, 'storeStatistic'])->name('about.statistics.store');
        Route::post('/about/statistics/reorder', [AboutController::class, 'reorderStatistics'])->name('about.statistics.reorder');
        Route::put('/about/statistics/{statistic}', [AboutController::class, 'updateStatistic'])->name('about.statistics.update');
        Route::delete('/about/statistics/{statistic}', [AboutController::class, 'destroyStatistic'])->name('about.statistics.destroy');

        // Skills & Categories
        Route::get('/skills', [SkillController::class, 'index'])->name('skills.index');
        Route::post('/skill-categories/reorder', [SkillController::class, 'reorderCategories'])->name('skills.categories.reorder');
        Route::post('/skill-categories', [SkillController::class, 'storeCategory'])->name('skills.categories.store');
        Route::put('/skill-categories/{category}', [SkillController::class, 'updateCategory'])->name('skills.categories.update');
        Route::delete('/skill-categories/{category}', [SkillController::class, 'destroyCategory'])->name('skills.categories.destroy');
        Route::post('/skills/reorder', [SkillController::class, 'reorderSkills'])->name('skills.reorder');
        Route::post('/skills', [SkillController::class, 'storeSkill'])->name('skills.store');
        Route::post('/skills/{skill}', [SkillController::class, 'updateSkill'])->name('skills.update');
        Route::delete('/skills/{skill}', [SkillController::class, 'destroySkill'])->name('skills.destroy');

        // Projects & Categories
        Route::get('/projects', [ProjectController::class, 'index'])->name('projects.index');
        Route::post('/project-categories', [ProjectController::class, 'storeCategory'])->name('projects.categories.store');
        Route::put('/project-categories/{category}', [ProjectController::class, 'updateCategory'])->name('projects.categories.update');
        Route::delete('/project-categories/{category}', [ProjectController::class, 'destroyCategory'])->name('projects.categories.destroy');
        Route::post('/projects/reorder', [ProjectController::class, 'reorder'])->name('projects.reorder');
        Route::post('/projects', [ProjectController::class, 'store'])->name('projects.store');
        Route::post('/projects/{project}', [ProjectController::class, 'update'])->name('projects.update');
        Route::delete('/projects/{project}', [ProjectController::class, 'destroy'])->name('projects.destroy');
        Route::delete('/project-images/{image}', [ProjectController::class, 'destroyImage'])->name('projects.images.destroy');
        Route::patch('/projects/{project}/publish', [ProjectController::class, 'togglePublish'])->name('projects.publish');
        Route::patch('/projects/{project}/featured', [ProjectController::class, 'toggleFeatured'])->name('projects.featured');

        // Experience
        Route::get('/experience', [ExperienceController::class, 'index'])->name('experience.index');
        Route::post('/experience/reorder', [ExperienceController::class, 'reorder'])->name('experience.reorder');
        Route::post('/experience', [ExperienceController::class, 'store'])->name('experience.store');
        Route::post('/experience/{experience}', [ExperienceController::class, 'update'])->name('experience.update');
        Route::delete('/experience/{experience}', [ExperienceController::class, 'destroy'])->name('experience.destroy');

        // Education
        Route::get('/education', [EducationController::class, 'index'])->name('education.index');
        Route::post('/education/reorder', [EducationController::class, 'reorder'])->name('education.reorder');
        Route::post('/education', [EducationController::class, 'store'])->name('education.store');
        Route::post('/education/{education}', [EducationController::class, 'update'])->name('education.update');
        Route::delete('/education/{education}', [EducationController::class, 'destroy'])->name('education.destroy');

        // Certifications
        Route::get('/certifications', [CertificationController::class, 'index'])->name('certifications.index');
        Route::post('/certifications/reorder', [CertificationController::class, 'reorder'])->name('certifications.reorder');
        Route::post('/certifications', [CertificationController::class, 'store'])->name('certifications.store');
        Route::post('/certifications/{certification}', [CertificationController::class, 'update'])->name('certifications.update');
        Route::delete('/certifications/{certification}', [CertificationController::class, 'destroy'])->name('certifications.destroy');

        // Social Links
        Route::get('/social-links', [SocialLinkController::class, 'index'])->name('social-links.index');
        Route::post('/social-links/reorder', [SocialLinkController::class, 'reorder'])->name('social-links.reorder');
        Route::post('/social-links', [SocialLinkController::class, 'store'])->name('social-links.store');
        Route::put('/social-links/{socialLink}', [SocialLinkController::class, 'update'])->name('social-links.update');
        Route::delete('/social-links/{socialLink}', [SocialLinkController::class, 'destroy'])->name('social-links.destroy');

        // Contact Messages
        Route::get('/messages', [ContactMessageController::class, 'index'])->name('messages.index');
        Route::patch('/messages/{message}/read', [ContactMessageController::class, 'toggleRead'])->name('messages.read');
        Route::delete('/messages/{message}', [ContactMessageController::class, 'destroy'])->name('messages.destroy');

        // Website Settings, Design Switcher & QR Code
        Route::get('/settings', [WebsiteSettingController::class, 'edit'])->name('settings.edit');
        Route::post('/settings', [WebsiteSettingController::class, 'update'])->name('settings.update');
        Route::patch('/settings/design', [WebsiteSettingController::class, 'updateDesign'])->name('settings.design');
        Route::get('/qr-code', [WebsiteSettingController::class, 'qrCode'])->name('qr-code.show');
    });
});
