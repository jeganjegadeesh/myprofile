<?php

namespace App\Http\Controllers\Admin;

use App\Http\Controllers\Controller;
use App\Models\Profile;
use App\Models\WebsiteSetting;
use App\Services\MediaUploadService;
use App\Services\PortfolioDataService;
use Illuminate\Http\RedirectResponse;
use Illuminate\Http\Request;
use Illuminate\Validation\Rule;
use Inertia\Inertia;
use Inertia\Response;

class WebsiteSettingController extends Controller
{
    public function edit(Request $request, PortfolioDataService $portfolioData): Response
    {
        $user = $request->user();
        $rawSettings = WebsiteSetting::where('user_id', $user->id)->first();

        return Inertia::render('Admin/Settings', [
            'settings' => $portfolioData->normalizeSettings($rawSettings, $user),
            'availableDesigns' => WebsiteSetting::availableDesigns(),
            'publicUrl' => $user->is_primary ? url('/') : url('/' . $user->slug),
        ]);
    }

    public function update(Request $request, MediaUploadService $media, PortfolioDataService $portfolioData): RedirectResponse
    {
        $user = $request->user();
        $userId = $user->id;
        $designKeys = collect(WebsiteSetting::availableDesigns())->pluck('key')->all();

        $validated = $request->validate([
            'website_title' => ['required', 'string', 'max:140'],
            'website_description' => ['nullable', 'string', 'max:600'],
            'theme_accent_color' => ['required', 'regex:/^#([A-Fa-f0-9]{6}|[A-Fa-f0-9]{3})$/'],
            'design_template' => ['required', 'string', Rule::in($designKeys)],
            'seo_title' => ['nullable', 'string', 'max:160'],
            'seo_description' => ['nullable', 'string', 'max:320'],
            'contact_heading' => ['nullable', 'string', 'max:160'],
            'contact_description' => ['nullable', 'string', 'max:600'],
            'contact_email' => ['nullable', 'email', 'max:190'],
            'footer_text' => ['nullable', 'string', 'max:500'],
            'copyright_text' => ['nullable', 'string', 'max:180'],
            'qr_destination_url' => ['nullable', 'url', 'max:255'],
            'section_config' => ['nullable', 'array'],
            'section_config.*.key' => ['required_with:section_config', 'string', 'max:40'],
            'section_config.*.label' => ['required_with:section_config', 'string', 'max:60'],
            'section_config.*.visible' => ['required_with:section_config', 'boolean'],
            'logo' => ['nullable', 'file', 'mimes:jpg,jpeg,png,webp,svg', 'max:2048'],
            'remove_logo' => ['boolean'],
            'favicon' => ['nullable', 'file', 'mimes:png,ico,svg,jpg,jpeg,webp', 'max:1024'],
            'remove_favicon' => ['boolean'],
            'og_image' => ['nullable', 'image', 'mimes:jpg,jpeg,png,webp', 'max:4096'],
            'remove_og_image' => ['boolean'],
        ]);

        $settings = WebsiteSetting::firstOrNew(['user_id' => $userId]);

        if ($request->boolean('remove_logo') && $settings->logo) {
            $media->delete($settings->logo);
            $settings->logo = null;
        }
        if ($request->hasFile('logo')) {
            $settings->logo = $media->upload($request->file('logo'), 'settings', $settings->logo, 600);
        }

        if ($request->boolean('remove_favicon') && $settings->favicon) {
            $media->delete($settings->favicon);
            $settings->favicon = null;
        }
        if ($request->hasFile('favicon')) {
            $settings->favicon = $media->upload($request->file('favicon'), 'settings', $settings->favicon, 256);
        }

        if ($request->boolean('remove_og_image') && $settings->og_image) {
            $media->delete($settings->og_image);
            $settings->og_image = null;
        }
        if ($request->hasFile('og_image')) {
            $settings->og_image = $media->upload($request->file('og_image'), 'settings', $settings->og_image, 1200);
        }

        $settings->fill([
            'user_id' => $userId,
            'website_title' => $validated['website_title'],
            'website_description' => $validated['website_description'] ?? null,
            'theme_accent_color' => strtoupper($validated['theme_accent_color']),
            'design_template' => $validated['design_template'],
            'seo_title' => $validated['seo_title'] ?? null,
            'seo_description' => $validated['seo_description'] ?? null,
            'contact_heading' => $validated['contact_heading'] ?? null,
            'contact_description' => $validated['contact_description'] ?? null,
            'contact_email' => $validated['contact_email'] ?? null,
            'footer_text' => $validated['footer_text'] ?? null,
            'copyright_text' => $validated['copyright_text'] ?? null,
            'qr_destination_url' => $validated['qr_destination_url'] ?? null,
            'section_config' => $validated['section_config'] ?? $settings->section_config ?? WebsiteSetting::defaultSectionConfig(),
        ]);

        $settings->save();
        $portfolioData->clearCache($userId);

        return back()->with('success', 'Website settings updated successfully.');
    }

    public function updateDesign(Request $request, PortfolioDataService $portfolioData): RedirectResponse
    {
        $user = $request->user();
        $designKeys = collect(WebsiteSetting::availableDesigns())->pluck('key')->all();

        $validated = $request->validate([
            'design_template' => ['required', 'string', Rule::in($designKeys)],
        ]);

        $settings = WebsiteSetting::firstOrCreate(
            ['user_id' => $user->id],
            [
                'website_title' => "{$user->name} Portfolio",
                'theme_accent_color' => '#C5F467',
                'design_template' => WebsiteSetting::DEFAULT_DESIGN,
                'section_config' => WebsiteSetting::defaultSectionConfig(),
            ]
        );

        $settings->update(['design_template' => $validated['design_template']]);
        $portfolioData->clearCache($user->id);

        return back()->with('success', 'Portfolio design updated.');
    }

    public function qrCode(Request $request, PortfolioDataService $portfolioData): Response
    {
        $user = $request->user();
        $rawSettings = WebsiteSetting::where('user_id', $user->id)->first();
        $profile = Profile::where('user_id', $user->id)->first();

        return Inertia::render('Admin/QrCode', [
            'settings' => $portfolioData->normalizeSettings($rawSettings, $user),
            'profile' => $profile,
        ]);
    }
}
