<?php

namespace App\Http\Controllers\Admin;

use App\Http\Controllers\Controller;
use App\Models\Profile;
use App\Services\MediaUploadService;
use App\Services\PortfolioDataService;
use Illuminate\Http\RedirectResponse;
use Illuminate\Http\Request;
use Inertia\Inertia;
use Inertia\Response;

class ProfileController extends Controller
{
    public function edit(Request $request): Response
    {
        return Inertia::render('Admin/Profile', [
            'profile' => Profile::where('user_id', $request->user()->id)->first(),
        ]);
    }

    public function update(Request $request, MediaUploadService $media, PortfolioDataService $portfolioData): RedirectResponse
    {
        $userId = $request->user()->id;

        $validated = $request->validate([
            'display_name' => ['required', 'string', 'max:120'],
            'professional_title' => ['required', 'string', 'max:160'],
            'short_description' => ['nullable', 'string', 'max:1000'],
            'professional_email' => ['required', 'email', 'max:190'],
            'phone_number' => ['nullable', 'string', 'max:40'],
            'location' => ['nullable', 'string', 'max:160'],
            'availability_status' => ['nullable', 'string', 'max:120'],
            'is_available' => ['boolean'],
            'profile_image' => ['nullable', 'image', 'mimes:jpg,jpeg,png,webp', 'max:4096'],
            'remove_profile_image' => ['boolean'],
            'resume_pdf' => ['nullable', 'file', 'mimes:pdf', 'max:10240'],
            'remove_resume_pdf' => ['boolean'],
        ]);

        $profile = Profile::firstOrNew(['user_id' => $userId]);

        if ($request->boolean('remove_profile_image') && $profile->profile_image) {
            $media->delete($profile->profile_image);
            $profile->profile_image = null;
        }
        if ($request->hasFile('profile_image')) {
            $profile->profile_image = $media->upload($request->file('profile_image'), 'profile', $profile->profile_image, 1000);
        }

        if ($request->boolean('remove_resume_pdf') && $profile->resume_pdf) {
            $media->delete($profile->resume_pdf);
            $profile->resume_pdf = null;
        }
        if ($request->hasFile('resume_pdf')) {
            $profile->resume_pdf = $media->upload($request->file('resume_pdf'), 'resume', $profile->resume_pdf);
        }

        $profile->fill([
            'user_id' => $userId,
            'display_name' => $validated['display_name'],
            'professional_title' => $validated['professional_title'],
            'short_description' => $validated['short_description'] ?? null,
            'professional_email' => $validated['professional_email'],
            'phone_number' => $validated['phone_number'] ?? null,
            'location' => $validated['location'] ?? null,
            'availability_status' => $validated['availability_status'] ?? null,
            'is_available' => $request->boolean('is_available'),
        ]);

        $profile->save();
        $portfolioData->clearCache($userId);

        return back()->with('success', 'Profile updated successfully.');
    }
}
