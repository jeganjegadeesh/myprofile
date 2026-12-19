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
    public function index(Request $request): Response
    {
        return Inertia::render('Admin/SocialLinks', [
            'socialLinks' => SocialLink::where('user_id', $request->user()->id)->orderBy('display_order')->get(),
        ]);
    }

    public function store(Request $request, PortfolioDataService $portfolioData): RedirectResponse
    {
        $userId = $request->user()->id;

        $validated = $request->validate([
            'platform_name' => ['required', 'string', 'max:80'],
            'url' => ['required', 'url', 'max:255'],
            'icon' => ['nullable', 'string', 'max:60'],
            'is_visible' => ['boolean'],
        ]);

        SocialLink::create([
            'user_id' => $userId,
            'platform_name' => $validated['platform_name'],
            'url' => $validated['url'],
            'icon' => $validated['icon'] ?? 'Globe',
            'display_order' => ((int) SocialLink::where('user_id', $userId)->max('display_order')) + 1,
            'is_visible' => $request->boolean('is_visible', true),
        ]);

        $portfolioData->clearCache($userId);

        return back()->with('success', 'Social link added.');
    }

    public function update(Request $request, SocialLink $socialLink, PortfolioDataService $portfolioData): RedirectResponse
    {
        $userId = $request->user()->id;
        abort_if($socialLink->user_id !== $userId, 403);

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

        $portfolioData->clearCache($userId);

        return back()->with('success', 'Social link updated.');
    }

    public function destroy(Request $request, SocialLink $socialLink, PortfolioDataService $portfolioData): RedirectResponse
    {
        $userId = $request->user()->id;
        abort_if($socialLink->user_id !== $userId, 403);

        $socialLink->delete();
        $portfolioData->clearCache($userId);

        return back()->with('success', 'Social link deleted.');
    }

    public function reorder(Request $request, PortfolioDataService $portfolioData): RedirectResponse
    {
        $userId = $request->user()->id;

        $validated = $request->validate([
            'ids' => ['required', 'array'],
            'ids.*' => ['integer'],
        ]);

        foreach ($validated['ids'] as $index => $id) {
            SocialLink::where('user_id', $userId)->whereKey($id)->update(['display_order' => $index + 1]);
        }

        $portfolioData->clearCache($userId);

        return back()->with('success', 'Social links reordered.');
    }
}
