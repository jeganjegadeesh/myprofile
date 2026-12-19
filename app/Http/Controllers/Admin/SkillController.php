<?php

namespace App\Http\Controllers\Admin;

use App\Http\Controllers\Controller;
use App\Models\Skill;
use App\Models\SkillCategory;
use App\Services\MediaUploadService;
use App\Services\PortfolioDataService;
use Illuminate\Http\RedirectResponse;
use Illuminate\Http\Request;
use Illuminate\Support\Str;
use Illuminate\Validation\Rule;
use Inertia\Inertia;
use Inertia\Response;

class SkillController extends Controller
{
    public function index(Request $request): Response
    {
        $categories = SkillCategory::query()
            ->where('user_id', $request->user()->id)
            ->orderBy('display_order')
            ->with(['skills' => fn ($q) => $q->orderBy('display_order')])
            ->get();

        return Inertia::render('Admin/Skills', [
            'categories' => $categories,
        ]);
    }

    public function storeCategory(Request $request, PortfolioDataService $portfolioData): RedirectResponse
    {
        $userId = $request->user()->id;

        $validated = $request->validate([
            'name' => ['required', 'string', 'max:100'],
            'description' => ['nullable', 'string', 'max:300'],
            'is_active' => ['boolean'],
        ]);

        $slug = $this->uniqueCategorySlug($userId, $validated['name']);
        $nextOrder = ((int) SkillCategory::where('user_id', $userId)->max('display_order')) + 1;

        SkillCategory::create([
            'user_id' => $userId,
            'name' => $validated['name'],
            'slug' => $slug,
            'description' => $validated['description'] ?? null,
            'display_order' => $nextOrder,
            'is_active' => $request->boolean('is_active', true),
        ]);

        $portfolioData->clearCache($userId);

        return back()->with('success', 'Skill category created.');
    }

    public function updateCategory(Request $request, SkillCategory $category, PortfolioDataService $portfolioData): RedirectResponse
    {
        $userId = $request->user()->id;
        abort_if($category->user_id !== $userId, 403);

        $validated = $request->validate([
            'name' => ['required', 'string', 'max:100'],
            'description' => ['nullable', 'string', 'max:300'],
            'is_active' => ['boolean'],
        ]);

        $category->update([
            'name' => $validated['name'],
            'slug' => $this->uniqueCategorySlug($userId, $validated['name'], $category->id),
            'description' => $validated['description'] ?? null,
            'is_active' => $request->boolean('is_active', true),
        ]);

        $portfolioData->clearCache($userId);

        return back()->with('success', 'Skill category updated.');
    }

    public function destroyCategory(Request $request, SkillCategory $category, MediaUploadService $media, PortfolioDataService $portfolioData): RedirectResponse
    {
        $userId = $request->user()->id;
        abort_if($category->user_id !== $userId, 403);

        foreach ($category->skills as $skill) {
            if ($skill->icon_type === 'image') {
                $media->delete($skill->icon);
            }
        }
        $category->delete();
        $portfolioData->clearCache($userId);

        return back()->with('success', 'Skill category deleted.');
    }

    public function reorderCategories(Request $request, PortfolioDataService $portfolioData): RedirectResponse
    {
        $userId = $request->user()->id;

        $validated = $request->validate([
            'ids' => ['required', 'array'],
            'ids.*' => ['integer'],
        ]);

        foreach ($validated['ids'] as $index => $id) {
            SkillCategory::where('user_id', $userId)->whereKey($id)->update(['display_order' => $index + 1]);
        }

        $portfolioData->clearCache($userId);

        return back()->with('success', 'Skill categories reordered.');
    }

    public function storeSkill(Request $request, MediaUploadService $media, PortfolioDataService $portfolioData): RedirectResponse
    {
        $userId = $request->user()->id;

        $validated = $request->validate([
            'skill_category_id' => [
                'required',
                'integer',
                Rule::exists('skill_categories', 'id')->where('user_id', $userId),
            ],
            'name' => ['required', 'string', 'max:100'],
            'icon' => ['nullable', 'string', 'max:120'],
            'icon_file' => ['nullable', 'file', 'mimes:jpg,jpeg,png,webp,svg', 'max:2048'],
            'proficiency' => ['nullable', 'integer', 'min:1', 'max:100'],
            'is_active' => ['boolean'],
        ]);

        $iconValue = $validated['icon'] ?? 'Code2';
        $iconType = 'lucide';

        if ($request->hasFile('icon_file')) {
            $iconValue = $media->upload($request->file('icon_file'), 'skills', null, 256);
            $iconType = 'image';
        }

        $nextOrder = ((int) Skill::where('user_id', $userId)->where('skill_category_id', $validated['skill_category_id'])->max('display_order')) + 1;

        Skill::create([
            'user_id' => $userId,
            'skill_category_id' => $validated['skill_category_id'],
            'name' => $validated['name'],
            'icon' => $iconValue,
            'icon_type' => $iconType,
            'proficiency' => $validated['proficiency'] ?? null,
            'display_order' => $nextOrder,
            'is_active' => $request->boolean('is_active', true),
        ]);

        $portfolioData->clearCache($userId);

        return back()->with('success', 'Skill added.');
    }

    public function updateSkill(Request $request, Skill $skill, MediaUploadService $media, PortfolioDataService $portfolioData): RedirectResponse
    {
        $userId = $request->user()->id;
        abort_if($skill->user_id !== $userId, 403);

        $validated = $request->validate([
            'skill_category_id' => [
                'required',
                'integer',
                Rule::exists('skill_categories', 'id')->where('user_id', $userId),
            ],
            'name' => ['required', 'string', 'max:100'],
            'icon' => ['nullable', 'string', 'max:120'],
            'icon_file' => ['nullable', 'file', 'mimes:jpg,jpeg,png,webp,svg', 'max:2048'],
            'remove_icon_file' => ['boolean'],
            'proficiency' => ['nullable', 'integer', 'min:1', 'max:100'],
            'is_active' => ['boolean'],
        ]);

        $iconValue = $skill->icon;
        $iconType = $skill->icon_type;

        if ($request->boolean('remove_icon_file') && $skill->icon_type === 'image') {
            $media->delete($skill->icon);
            $iconValue = $validated['icon'] ?? 'Code2';
            $iconType = 'lucide';
        } elseif ($request->hasFile('icon_file')) {
            $oldPath = $skill->icon_type === 'image' ? $skill->icon : null;
            $iconValue = $media->upload($request->file('icon_file'), 'skills', $oldPath, 256);
            $iconType = 'image';
        } elseif ($skill->icon_type === 'lucide' || ! empty($validated['icon'])) {
            if ($skill->icon_type === 'image' && ! empty($validated['icon'])) {
                $media->delete($skill->icon);
            }
            $iconValue = $validated['icon'] ?? $skill->icon ?? 'Code2';
            $iconType = 'lucide';
        }

        $skill->update([
            'skill_category_id' => $validated['skill_category_id'],
            'name' => $validated['name'],
            'icon' => $iconValue,
            'icon_type' => $iconType,
            'proficiency' => $validated['proficiency'] ?? null,
            'is_active' => $request->boolean('is_active', true),
        ]);

        $portfolioData->clearCache($userId);

        return back()->with('success', 'Skill updated.');
    }

    public function destroySkill(Request $request, Skill $skill, MediaUploadService $media, PortfolioDataService $portfolioData): RedirectResponse
    {
        $userId = $request->user()->id;
        abort_if($skill->user_id !== $userId, 403);

        if ($skill->icon_type === 'image') {
            $media->delete($skill->icon);
        }
        $skill->delete();
        $portfolioData->clearCache($userId);

        return back()->with('success', 'Skill deleted.');
    }

    public function reorderSkills(Request $request, PortfolioDataService $portfolioData): RedirectResponse
    {
        $userId = $request->user()->id;

        $validated = $request->validate([
            'ids' => ['required', 'array'],
            'ids.*' => ['integer'],
        ]);

        foreach ($validated['ids'] as $index => $id) {
            Skill::where('user_id', $userId)->whereKey($id)->update(['display_order' => $index + 1]);
        }

        $portfolioData->clearCache($userId);

        return back()->with('success', 'Skills reordered.');
    }

    private function uniqueCategorySlug(int $userId, string $name, ?int $ignoreId = null): string
    {
        $base = Str::slug($name) ?: 'category';
        $slug = $base;
        $counter = 1;

        while (
            SkillCategory::where('user_id', $userId)
                ->where('slug', $slug)
                ->when($ignoreId, fn ($q) => $q->where('id', '!=', $ignoreId))
                ->exists()
        ) {
            $slug = "{$base}-{$counter}";
            $counter++;
        }

        return $slug;
    }
}
