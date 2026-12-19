<?php

namespace App\Http\Controllers\Admin;

use App\Http\Controllers\Controller;
use App\Models\AboutHighlight;
use App\Models\AboutSection;
use App\Models\AboutStatistic;
use App\Services\MediaUploadService;
use App\Services\PortfolioDataService;
use Illuminate\Http\RedirectResponse;
use Illuminate\Http\Request;
use Inertia\Inertia;
use Inertia\Response;

class AboutController extends Controller
{
    public function edit(Request $request): Response
    {
        $about = AboutSection::where('user_id', $request->user()->id)
            ->with(['highlights', 'statistics'])
            ->first();

        return Inertia::render('Admin/About', [
            'about' => $about,
        ]);
    }

    public function update(Request $request, MediaUploadService $media, PortfolioDataService $portfolioData): RedirectResponse
    {
        $userId = $request->user()->id;

        $validated = $request->validate([
            'section_title' => ['required', 'string', 'max:120'],
            'introduction' => ['nullable', 'string', 'max:500'],
            'description' => ['nullable', 'string', 'max:5000'],
            'is_visible' => ['boolean'],
            'about_image' => ['nullable', 'image', 'mimes:jpg,jpeg,png,webp', 'max:4096'],
            'remove_about_image' => ['boolean'],
        ]);

        $about = AboutSection::firstOrNew(['user_id' => $userId]);

        if ($request->boolean('remove_about_image') && $about->about_image) {
            $media->delete($about->about_image);
            $about->about_image = null;
        }
        if ($request->hasFile('about_image')) {
            $about->about_image = $media->upload($request->file('about_image'), 'about', $about->about_image, 1200);
        }

        $about->fill([
            'user_id' => $userId,
            'section_title' => $validated['section_title'],
            'introduction' => $validated['introduction'] ?? null,
            'description' => $validated['description'] ?? null,
            'is_visible' => $request->boolean('is_visible'),
        ]);

        $about->save();
        $portfolioData->clearCache($userId);

        return back()->with('success', 'About section updated successfully.');
    }

    public function storeHighlight(Request $request, PortfolioDataService $portfolioData): RedirectResponse
    {
        $userId = $request->user()->id;

        $validated = $request->validate([
            'title' => ['required', 'string', 'max:120'],
            'description' => ['nullable', 'string', 'max:500'],
            'icon' => ['nullable', 'string', 'max:60'],
            'is_visible' => ['boolean'],
        ]);

        $about = AboutSection::firstOrCreate(
            ['user_id' => $userId],
            ['section_title' => 'About Me', 'is_visible' => true]
        );
        $nextOrder = ((int) AboutHighlight::where('user_id', $userId)->max('display_order')) + 1;

        $about->highlights()->create([
            'user_id' => $userId,
            'title' => $validated['title'],
            'description' => $validated['description'] ?? null,
            'icon' => $validated['icon'] ?? 'Sparkles',
            'display_order' => $nextOrder,
            'is_visible' => $request->boolean('is_visible', true),
        ]);

        $portfolioData->clearCache($userId);

        return back()->with('success', 'Highlight added.');
    }

    public function updateHighlight(Request $request, AboutHighlight $highlight, PortfolioDataService $portfolioData): RedirectResponse
    {
        abort_if($highlight->user_id !== $request->user()->id, 403);

        $validated = $request->validate([
            'title' => ['required', 'string', 'max:120'],
            'description' => ['nullable', 'string', 'max:500'],
            'icon' => ['nullable', 'string', 'max:60'],
            'is_visible' => ['boolean'],
        ]);

        $highlight->update([
            'title' => $validated['title'],
            'description' => $validated['description'] ?? null,
            'icon' => $validated['icon'] ?? 'Sparkles',
            'is_visible' => $request->boolean('is_visible', true),
        ]);

        $portfolioData->clearCache($request->user()->id);

        return back()->with('success', 'Highlight updated.');
    }

    public function destroyHighlight(Request $request, AboutHighlight $highlight, PortfolioDataService $portfolioData): RedirectResponse
    {
        abort_if($highlight->user_id !== $request->user()->id, 403);

        $highlight->delete();
        $portfolioData->clearCache($request->user()->id);

        return back()->with('success', 'Highlight deleted.');
    }

    public function reorderHighlights(Request $request, PortfolioDataService $portfolioData): RedirectResponse
    {
        $userId = $request->user()->id;

        $validated = $request->validate([
            'ids' => ['required', 'array'],
            'ids.*' => ['integer'],
        ]);

        foreach ($validated['ids'] as $index => $id) {
            AboutHighlight::where('user_id', $userId)->whereKey($id)->update(['display_order' => $index + 1]);
        }

        $portfolioData->clearCache($userId);

        return back()->with('success', 'Highlights reordered.');
    }

    public function storeStatistic(Request $request, PortfolioDataService $portfolioData): RedirectResponse
    {
        $userId = $request->user()->id;

        $validated = $request->validate([
            'label' => ['required', 'string', 'max:100'],
            'value' => ['required', 'string', 'max:40'],
            'suffix' => ['nullable', 'string', 'max:16'],
            'is_visible' => ['boolean'],
        ]);

        $about = AboutSection::firstOrCreate(
            ['user_id' => $userId],
            ['section_title' => 'About Me', 'is_visible' => true]
        );
        $nextOrder = ((int) AboutStatistic::where('user_id', $userId)->max('display_order')) + 1;

        $about->statistics()->create([
            'user_id' => $userId,
            'label' => $validated['label'],
            'value' => $validated['value'],
            'suffix' => $validated['suffix'] ?? null,
            'display_order' => $nextOrder,
            'is_visible' => $request->boolean('is_visible', true),
        ]);

        $portfolioData->clearCache($userId);

        return back()->with('success', 'Statistic added.');
    }

    public function updateStatistic(Request $request, AboutStatistic $statistic, PortfolioDataService $portfolioData): RedirectResponse
    {
        abort_if($statistic->user_id !== $request->user()->id, 403);

        $validated = $request->validate([
            'label' => ['required', 'string', 'max:100'],
            'value' => ['required', 'string', 'max:40'],
            'suffix' => ['nullable', 'string', 'max:16'],
            'is_visible' => ['boolean'],
        ]);

        $statistic->update([
            'label' => $validated['label'],
            'value' => $validated['value'],
            'suffix' => $validated['suffix'] ?? null,
            'is_visible' => $request->boolean('is_visible', true),
        ]);

        $portfolioData->clearCache($request->user()->id);

        return back()->with('success', 'Statistic updated.');
    }

    public function destroyStatistic(Request $request, AboutStatistic $statistic, PortfolioDataService $portfolioData): RedirectResponse
    {
        abort_if($statistic->user_id !== $request->user()->id, 403);

        $statistic->delete();
        $portfolioData->clearCache($request->user()->id);

        return back()->with('success', 'Statistic deleted.');
    }

    public function reorderStatistics(Request $request, PortfolioDataService $portfolioData): RedirectResponse
    {
        $userId = $request->user()->id;

        $validated = $request->validate([
            'ids' => ['required', 'array'],
            'ids.*' => ['integer'],
        ]);

        foreach ($validated['ids'] as $index => $id) {
            AboutStatistic::where('user_id', $userId)->whereKey($id)->update(['display_order' => $index + 1]);
        }

        $portfolioData->clearCache($userId);

        return back()->with('success', 'Statistics reordered.');
    }
}
