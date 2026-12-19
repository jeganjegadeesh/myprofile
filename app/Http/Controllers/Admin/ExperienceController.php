<?php

namespace App\Http\Controllers\Admin;

use App\Http\Controllers\Controller;
use App\Models\Experience;
use App\Services\MediaUploadService;
use App\Services\PortfolioDataService;
use Illuminate\Http\RedirectResponse;
use Illuminate\Http\Request;
use Inertia\Inertia;
use Inertia\Response;

class ExperienceController extends Controller
{
    public function index(Request $request): Response
    {
        $experiences = Experience::query()
            ->where('user_id', $request->user()->id)
            ->orderBy('display_order')
            ->with(['responsibilities', 'technologies'])
            ->get();

        return Inertia::render('Admin/Experience', [
            'experiences' => $experiences,
        ]);
    }

    public function store(Request $request, MediaUploadService $media, PortfolioDataService $portfolioData): RedirectResponse
    {
        $userId = $request->user()->id;
        $validated = $this->validateExperience($request);

        $logo = null;
        if ($request->hasFile('company_logo')) {
            $logo = $media->upload($request->file('company_logo'), 'experience', null, 512);
        }

        $isCurrent = $request->boolean('is_current');
        $experience = Experience::create([
            'user_id' => $userId,
            'company_name' => $validated['company_name'],
            'job_title' => $validated['job_title'],
            'employment_type' => $validated['employment_type'] ?? null,
            'start_date' => $validated['start_date'],
            'end_date' => $isCurrent ? null : ($validated['end_date'] ?? null),
            'is_current' => $isCurrent,
            'description' => $validated['description'] ?? null,
            'company_logo' => $logo,
            'display_order' => ((int) Experience::where('user_id', $userId)->max('display_order')) + 1,
            'is_visible' => $request->boolean('is_visible', true),
        ]);

        $this->syncRelations($experience, $validated);
        $portfolioData->clearCache($userId);

        return back()->with('success', 'Experience added.');
    }

    public function update(Request $request, Experience $experience, MediaUploadService $media, PortfolioDataService $portfolioData): RedirectResponse
    {
        $userId = $request->user()->id;
        abort_if($experience->user_id !== $userId, 403);

        $validated = $this->validateExperience($request);

        $logo = $experience->company_logo;
        if ($request->boolean('remove_company_logo') && $logo) {
            $media->delete($logo);
            $logo = null;
        }
        if ($request->hasFile('company_logo')) {
            $logo = $media->upload($request->file('company_logo'), 'experience', $logo, 512);
        }

        $isCurrent = $request->boolean('is_current');
        $experience->update([
            'company_name' => $validated['company_name'],
            'job_title' => $validated['job_title'],
            'employment_type' => $validated['employment_type'] ?? null,
            'start_date' => $validated['start_date'],
            'end_date' => $isCurrent ? null : ($validated['end_date'] ?? null),
            'is_current' => $isCurrent,
            'description' => $validated['description'] ?? null,
            'company_logo' => $logo,
            'is_visible' => $request->boolean('is_visible', true),
        ]);

        $this->syncRelations($experience, $validated);
        $portfolioData->clearCache($userId);

        return back()->with('success', 'Experience updated.');
    }

    public function destroy(Request $request, Experience $experience, MediaUploadService $media, PortfolioDataService $portfolioData): RedirectResponse
    {
        $userId = $request->user()->id;
        abort_if($experience->user_id !== $userId, 403);

        $media->delete($experience->company_logo);
        $experience->delete();
        $portfolioData->clearCache($userId);

        return back()->with('success', 'Experience deleted.');
    }

    public function reorder(Request $request, PortfolioDataService $portfolioData): RedirectResponse
    {
        $userId = $request->user()->id;

        $validated = $request->validate([
            'ids' => ['required', 'array'],
            'ids.*' => ['integer'],
        ]);

        foreach ($validated['ids'] as $index => $id) {
            Experience::where('user_id', $userId)->whereKey($id)->update(['display_order' => $index + 1]);
        }

        $portfolioData->clearCache($userId);

        return back()->with('success', 'Experience entries reordered.');
    }

    /**
     * @return array<string, mixed>
     */
    private function validateExperience(Request $request): array
    {
        return $request->validate([
            'company_name' => ['required', 'string', 'max:140'],
            'job_title' => ['required', 'string', 'max:140'],
            'employment_type' => ['nullable', 'string', 'max:60'],
            'start_date' => ['required', 'date'],
            'end_date' => ['nullable', 'date', 'after_or_equal:start_date'],
            'is_current' => ['boolean'],
            'description' => ['nullable', 'string', 'max:2000'],
            'is_visible' => ['boolean'],
            'remove_company_logo' => ['boolean'],
            'company_logo' => ['nullable', 'file', 'mimes:jpg,jpeg,png,webp,svg', 'max:2048'],
            'responsibilities' => ['nullable', 'array'],
            'responsibilities.*' => ['string', 'max:500'],
            'technologies' => ['nullable', 'array'],
            'technologies.*' => ['string', 'max:80'],
        ]);
    }

    /**
     * @param  array<string, mixed>  $validated
     */
    private function syncRelations(Experience $experience, array $validated): void
    {
        $experience->responsibilities()->delete();
        $resps = collect($validated['responsibilities'] ?? [])->map(fn ($r) => trim((string) $r))->filter()->values();
        foreach ($resps as $i => $text) {
            $experience->responsibilities()->create([
                'responsibility' => $text,
                'display_order' => $i + 1,
            ]);
        }

        $experience->technologies()->delete();
        $techs = collect($validated['technologies'] ?? [])->map(fn ($t) => trim((string) $t))->filter()->unique()->values();
        foreach ($techs as $i => $tech) {
            $experience->technologies()->create([
                'name' => $tech,
                'display_order' => $i + 1,
            ]);
        }
    }
}
