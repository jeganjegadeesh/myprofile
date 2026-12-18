<?php

namespace App\Http\Controllers\Admin;

use App\Http\Controllers\Controller;
use App\Models\SocialLink;
use App\Services\PortfolioDataService;
use Illuminate\Http\RedirectResponse;
use Illuminate\Http\Request;
use Inertia\Inertia;
use Inertia\Response;

class SocialLinkController extends Controller
{
    public function index(): Response
    {
        return Inertia::render('Admin/SocialLinks', [
            'socialLinks' => SocialLink::orderBy('display_order')->get(),
        ]);
    }

    public function store(Request $request, PortfolioDataService $portfolioData): RedirectResponse
    {
        $validated = $request->validate([
            'platform_name' => ['required', 'string', 'max:80'],
            'url' => ['required', 'url', 'max:255'],
            'icon' => ['nullable', 'string', 'max:60'],
            'is_visible' => ['boolean'],
        ]);

        SocialLink::create([
            'platform_name' => $validated['platform_name'],
            'url' => $validated['url'],
            'icon' => $validated['icon'] ?? 'Globe',
            'display_order' => ((int) SocialLink::max('display_order')) + 1,
            'is_visible' => $request->boolean('is_visible', true),
        ]);

        $portfolioData->clearCache();

        return back()->with('success', 'Social link added.');
    }

    public function update(Request $request, SocialLink $socialLink, PortfolioDataService $portfolioData): RedirectResponse
    {
        $validated = $request->validate([
            'platform_name' => ['required', 'string', 'max:80'],
            'url' => ['required', 'url', 'max:255'],
            'icon' => ['nullable', 'string', 'max:60'],
            'is_visible' => ['boolean'],
        ]);

        $socialLink->update([
            'platform_name' => $validated['platform_name'],
            'url' => $validated['url'],
            'icon' => $validated['icon'] ?? 'Globe',
            'is_visible' => $request->boolean('is_visible', true),
        ]);

        $portfolioData->clearCache();

        return back()->with('success', 'Social link updated.');
    }

    public function destroy(SocialLink $socialLink, PortfolioDataService $portfolioData): RedirectResponse
    {
        $socialLink->delete();
        $portfolioData->clearCache();

        return back()->with('success', 'Social link deleted.');
    }

    public function reorder(Request $request, PortfolioDataService $portfolioData): RedirectResponse
    {
        $validated = $request->validate([
            'ids' => ['required', 'array'],
            'ids.*' => ['integer', 'exists:social_links,id'],
        ]);

        foreach ($validated['ids'] as $index => $id) {
            SocialLink::whereKey($id)->update(['display_order' => $index + 1]);
        }

        $portfolioData->clearCache();

        return back()->with('success', 'Social links reordered.');
    }
}
