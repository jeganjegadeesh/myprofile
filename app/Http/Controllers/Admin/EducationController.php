<?php

namespace App\Http\Controllers\Admin;

use App\Http\Controllers\Controller;
use App\Models\Education;
use App\Services\MediaUploadService;
use App\Services\PortfolioDataService;
use Illuminate\Http\RedirectResponse;
use Illuminate\Http\Request;
use Inertia\Inertia;
use Inertia\Response;

class EducationController extends Controller
{
    public function index(): Response
    {
        return Inertia::render('Admin/Education', [
            'education' => Education::orderBy('display_order')->get(),
        ]);
    }

    public function store(Request $request, MediaUploadService $media, PortfolioDataService $portfolioData): RedirectResponse
    {
        $validated = $this->validateEducation($request);

        $logo = null;
        if ($request->hasFile('institution_logo')) {
            $logo = $media->upload($request->file('institution_logo'), 'education', null, 512);
        }

        Education::create([
            'institution_name' => $validated['institution_name'],
            'qualification' => $validated['qualification'],
            'field_of_study' => $validated['field_of_study'] ?? null,
            'start_year' => $validated['start_year'],
            'completion_year' => $validated['completion_year'] ?? null,
            'grade' => $validated['grade'] ?? null,
            'institution_logo' => $logo,
            'description' => $validated['description'] ?? null,
            'display_order' => ((int) Education::max('display_order')) + 1,
            'is_visible' => $request->boolean('is_visible', true),
        ]);

        $portfolioData->clearCache();

        return back()->with('success', 'Education entry added.');
    }

    public function update(Request $request, Education $education, MediaUploadService $media, PortfolioDataService $portfolioData): RedirectResponse
    {
        $validated = $this->validateEducation($request);

        $logo = $education->institution_logo;
        if ($request->boolean('remove_institution_logo') && $logo) {
            $media->delete($logo);
            $logo = null;
        }
        if ($request->hasFile('institution_logo')) {
            $logo = $media->upload($request->file('institution_logo'), 'education', $logo, 512);
        }

        $education->update([
            'institution_name' => $validated['institution_name'],
            'qualification' => $validated['qualification'],
            'field_of_study' => $validated['field_of_study'] ?? null,
            'start_year' => $validated['start_year'],
            'completion_year' => $validated['completion_year'] ?? null,
            'grade' => $validated['grade'] ?? null,
            'institution_logo' => $logo,
            'description' => $validated['description'] ?? null,
            'is_visible' => $request->boolean('is_visible', true),
        ]);

        $portfolioData->clearCache();

        return back()->with('success', 'Education entry updated.');
    }

    public function destroy(Education $education, MediaUploadService $media, PortfolioDataService $portfolioData): RedirectResponse
    {
        $media->delete($education->institution_logo);
        $education->delete();
        $portfolioData->clearCache();

        return back()->with('success', 'Education entry deleted.');
    }

    public function reorder(Request $request, PortfolioDataService $portfolioData): RedirectResponse
    {
        $validated = $request->validate([
            'ids' => ['required', 'array'],
            'ids.*' => ['integer', 'exists:education,id'],
        ]);

        foreach ($validated['ids'] as $index => $id) {
            Education::whereKey($id)->update(['display_order' => $index + 1]);
        }

        $portfolioData->clearCache();

        return back()->with('success', 'Education entries reordered.');
    }

    /**
     * @return array<string, mixed>
     */
    private function validateEducation(Request $request): array
    {
        return $request->validate([
            'institution_name' => ['required', 'string', 'max:160'],
            'qualification' => ['required', 'string', 'max:160'],
            'field_of_study' => ['nullable', 'string', 'max:160'],
            'start_year' => ['required', 'string', 'max:10'],
            'completion_year' => ['nullable', 'string', 'max:10'],
            'grade' => ['nullable', 'string', 'max:40'],
            'description' => ['nullable', 'string', 'max:1500'],
            'is_visible' => ['boolean'],
            'remove_institution_logo' => ['boolean'],
            'institution_logo' => ['nullable', 'file', 'mimes:jpg,jpeg,png,webp,svg', 'max:2048'],
        ]);
    }
}
