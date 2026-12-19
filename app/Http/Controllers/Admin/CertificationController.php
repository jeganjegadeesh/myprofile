<?php

namespace App\Http\Controllers\Admin;

use App\Http\Controllers\Controller;
use App\Models\Certification;
use App\Services\MediaUploadService;
use App\Services\PortfolioDataService;
use Illuminate\Http\RedirectResponse;
use Illuminate\Http\Request;
use Inertia\Inertia;
use Inertia\Response;

class CertificationController extends Controller
{
    public function index(Request $request): Response
    {
        return Inertia::render('Admin/Certifications', [
            'certifications' => Certification::where('user_id', $request->user()->id)->orderBy('display_order')->get(),
        ]);
    }

    public function store(Request $request, MediaUploadService $media, PortfolioDataService $portfolioData): RedirectResponse
    {
        $userId = $request->user()->id;
        $validated = $this->validateCertification($request);

        $file = null;
        if ($request->hasFile('certificate_file')) {
            $file = $media->upload($request->file('certificate_file'), 'certifications', null, 1400);
        }

        Certification::create([
            'user_id' => $userId,
            'name' => $validated['name'],
            'issuing_organization' => $validated['issuing_organization'],
            'issue_date' => $validated['issue_date'] ?? null,
            'expiry_date' => $validated['expiry_date'] ?? null,
            'certificate_file' => $file,
            'credential_url' => $validated['credential_url'] ?? null,
            'description' => $validated['description'] ?? null,
            'display_order' => ((int) Certification::where('user_id', $userId)->max('display_order')) + 1,
            'is_visible' => $request->boolean('is_visible', true),
        ]);

        $portfolioData->clearCache($userId);

        return back()->with('success', 'Certification added.');
    }

    public function update(Request $request, Certification $certification, MediaUploadService $media, PortfolioDataService $portfolioData): RedirectResponse
    {
        $userId = $request->user()->id;
        abort_if($certification->user_id !== $userId, 403);

        $validated = $this->validateCertification($request);

        $file = $certification->certificate_file;
        if ($request->boolean('remove_certificate_file') && $file) {
            $media->delete($file);
            $file = null;
        }
        if ($request->hasFile('certificate_file')) {
            $file = $media->upload($request->file('certificate_file'), 'certifications', $file, 1400);
        }

        $certification->update([
            'name' => $validated['name'],
            'issuing_organization' => $validated['issuing_organization'],
            'issue_date' => $validated['issue_date'] ?? null,
            'expiry_date' => $validated['expiry_date'] ?? null,
            'certificate_file' => $file,
            'credential_url' => $validated['credential_url'] ?? null,
            'description' => $validated['description'] ?? null,
            'is_visible' => $request->boolean('is_visible', true),
        ]);

        $portfolioData->clearCache($userId);

        return back()->with('success', 'Certification updated.');
    }

    public function destroy(Request $request, Certification $certification, MediaUploadService $media, PortfolioDataService $portfolioData): RedirectResponse
    {
        $userId = $request->user()->id;
        abort_if($certification->user_id !== $userId, 403);

        $media->delete($certification->certificate_file);
        $certification->delete();
        $portfolioData->clearCache($userId);

        return back()->with('success', 'Certification deleted.');
    }

    public function reorder(Request $request, PortfolioDataService $portfolioData): RedirectResponse
    {
        $userId = $request->user()->id;

        $validated = $request->validate([
            'ids' => ['required', 'array'],
            'ids.*' => ['integer'],
        ]);

        foreach ($validated['ids'] as $index => $id) {
            Certification::where('user_id', $userId)->whereKey($id)->update(['display_order' => $index + 1]);
        }

        $portfolioData->clearCache($userId);

        return back()->with('success', 'Certifications reordered.');
    }

    /**
     * @return array<string, mixed>
     */
    private function validateCertification(Request $request): array
    {
        return $request->validate([
            'name' => ['required', 'string', 'max:160'],
            'issuing_organization' => ['required', 'string', 'max:160'],
            'issue_date' => ['nullable', 'date'],
            'expiry_date' => ['nullable', 'date', 'after_or_equal:issue_date'],
            'credential_url' => ['nullable', 'url', 'max:255'],
            'description' => ['nullable', 'string', 'max:1500'],
            'is_visible' => ['boolean'],
            'remove_certificate_file' => ['boolean'],
            'certificate_file' => ['nullable', 'file', 'mimes:jpg,jpeg,png,webp,pdf', 'max:10240'],
        ]);
    }
}
