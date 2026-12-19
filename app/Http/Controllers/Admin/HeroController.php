<?php

namespace App\Http\Controllers\Admin;

use App\Http\Controllers\Controller;
use App\Models\HeroSection;
use App\Services\MediaUploadService;
use App\Services\PortfolioDataService;
use Illuminate\Http\RedirectResponse;
use Illuminate\Http\Request;
use Inertia\Inertia;
use Inertia\Response;

class HeroController extends Controller
{
    public function edit(Request $request): Response
    {
        return Inertia::render('Admin/Hero', [
            'hero' => HeroSection::where('user_id', $request->user()->id)->first(),
        ]);
    }

    public function update(Request $request, MediaUploadService $media, PortfolioDataService $portfolioData): RedirectResponse
    {
        $userId = $request->user()->id;

        $validated = $request->validate([
            'main_heading' => ['required', 'string', 'max:160'],
            'highlighted_heading' => ['nullable', 'string', 'max:160'],
            'subtitle' => ['nullable', 'string', 'max:180'],
            'description' => ['nullable', 'string', 'max:1200'],
            'primary_btn_label' => ['nullable', 'string', 'max:60'],
            'primary_btn_url' => ['nullable', 'string', 'max:255'],
            'secondary_btn_label' => ['nullable', 'string', 'max:60'],
            'secondary_btn_url' => ['nullable', 'string', 'max:255'],
            'show_social_links' => ['boolean'],
            'hero_image' => ['nullable', 'file', 'mimes:jpg,jpeg,png,webp,svg', 'max:5120'],
            'remove_hero_image' => ['boolean'],
        ]);

        $hero = HeroSection::firstOrNew(['user_id' => $userId]);

        if ($request->boolean('remove_hero_image') && $hero->hero_image) {
            $media->delete($hero->hero_image);
            $hero->hero_image = null;
        }
        if ($request->hasFile('hero_image')) {
            $hero->hero_image = $media->upload($request->file('hero_image'), 'hero', $hero->hero_image, 1400);
        }

        $hero->fill([
            'user_id' => $userId,
            'main_heading' => $validated['main_heading'],
            'highlighted_heading' => $validated['highlighted_heading'] ?? null,
            'subtitle' => $validated['subtitle'] ?? null,
            'description' => $validated['description'] ?? null,
            'primary_btn_label' => $validated['primary_btn_label'] ?? null,
            'primary_btn_url' => $validated['primary_btn_url'] ?? null,
            'secondary_btn_label' => $validated['secondary_btn_label'] ?? null,
            'secondary_btn_url' => $validated['secondary_btn_url'] ?? null,
            'show_social_links' => $request->boolean('show_social_links'),
        ]);

        $hero->save();
        $portfolioData->clearCache($userId);

        return back()->with('success', 'Hero section updated successfully.');
    }
}
