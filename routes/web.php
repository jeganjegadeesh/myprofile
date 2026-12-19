<?php

use App\Http\Controllers\ContactController;
use App\Http\Controllers\PublicPortfolioController;
use App\Http\Controllers\SeoController;
use Illuminate\Support\Facades\Route;

Route::get('/', [PublicPortfolioController::class, 'index'])->name('home');
Route::post('/contact', [ContactController::class, 'store'])
    ->middleware('throttle:5,1')
    ->name('contact.store');

Route::get('/sitemap.xml', [SeoController::class, 'sitemap'])->name('sitemap');
Route::get('/robots.txt', [SeoController::class, 'robots'])->name('robots');

require __DIR__.'/admin.php';

// User-specific portfolio routes (e.g. /john, /alex)
Route::get('/{slug}', [PublicPortfolioController::class, 'show'])
    ->where('slug', '[a-z0-9-]+')
    ->name('portfolio.show');
Route::post('/{slug}/contact', [ContactController::class, 'storeForUser'])
    ->where('slug', '[a-z0-9-]+')
    ->middleware('throttle:5,1')
    ->name('portfolio.contact.store');
