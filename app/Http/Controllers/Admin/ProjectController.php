<?php

namespace App\Http\Controllers\Admin;

use App\Http\Controllers\Controller;
use App\Models\Project;
use App\Models\ProjectCategory;
use App\Models\ProjectImage;
use App\Services\MediaUploadService;
use App\Services\PortfolioDataService;
use Illuminate\Http\RedirectResponse;
use Illuminate\Http\Request;
use Illuminate\Support\Str;
use Illuminate\Validation\Rule;
use Inertia\Inertia;
use Inertia\Response;

class ProjectController extends Controller
{
    public function index(Request $request): Response
    {
        $userId = $request->user()->id;

        $categories = ProjectCategory::where('user_id', $userId)->orderBy('display_order')->get();
        $projects = Project::query()
            ->where('user_id', $userId)
            ->orderBy('display_order')
            ->with(['category:id,name,slug', 'images', 'technologies'])
            ->get();

        return Inertia::render('Admin/Projects', [
            'categories' => $categories,
            'projects' => $projects,
        ]);
    }

    public function storeCategory(Request $request, PortfolioDataService $portfolioData): RedirectResponse
    {
        $userId = $request->user()->id;

        $validated = $request->validate([
            'name' => ['required', 'string', 'max:100'],
            'is_active' => ['boolean'],
        ]);

        ProjectCategory::create([
            'user_id' => $userId,
            'name' => $validated['name'],
            'slug' => $this->uniqueCategorySlug($userId, $validated['name']),
            'display_order' => ((int) ProjectCategory::where('user_id', $userId)->max('display_order')) + 1,
            'is_active' => $request->boolean('is_active', true),
        ]);

        $portfolioData->clearCache($userId);

        return back()->with('success', 'Project category created.');
    }

    public function updateCategory(Request $request, ProjectCategory $category, PortfolioDataService $portfolioData): RedirectResponse
    {
        $userId = $request->user()->id;
        abort_if($category->user_id !== $userId, 403);

        $validated = $request->validate([
            'name' => ['required', 'string', 'max:100'],
            'is_active' => ['boolean'],
        ]);

        $category->update([
            'name' => $validated['name'],
            'slug' => $this->uniqueCategorySlug($userId, $validated['name'], $category->id),
            'is_active' => $request->boolean('is_active', true),
        ]);

        $portfolioData->clearCache($userId);

        return back()->with('success', 'Project category updated.');
    }

    public function destroyCategory(Request $request, ProjectCategory $category, PortfolioDataService $portfolioData): RedirectResponse
    {
        $userId = $request->user()->id;
        abort_if($category->user_id !== $userId, 403);

        $category->delete();
        $portfolioData->clearCache($userId);

        return back()->with('success', 'Project category deleted.');
    }

    public function store(Request $request, MediaUploadService $media, PortfolioDataService $portfolioData): RedirectResponse
    {
        $userId = $request->user()->id;
        $validated = $this->validateProject($request, $userId);

        $thumbnail = null;
        if ($request->hasFile('thumbnail')) {
            $thumbnail = $media->upload($request->file('thumbnail'), 'projects', null, 1400);
        }

        $project = Project::create([
            'user_id' => $userId,
            'project_category_id' => ($validated['project_category_id'] ?? null) ?: null,
            'title' => $validated['title'],
            'slug' => $this->uniqueProjectSlug($userId, $validated['title']),
            'short_description' => $validated['short_description'],
            'detailed_description' => $validated['detailed_description'] ?? null,
            'thumbnail' => $thumbnail,
            'github_url' => $validated['github_url'] ?? null,
            'live_url' => $validated['live_url'] ?? null,
            'is_featured' => $request->boolean('is_featured'),
            'is_published' => $request->boolean('is_published', true),
            'display_order' => ((int) Project::where('user_id', $userId)->max('display_order')) + 1,
        ]);

        $this->syncTechnologies($project, $validated['technologies'] ?? []);
        $this->appendScreenshots($project, $request, $media);

        $portfolioData->clearCache($userId);

        return back()->with('success', 'Project created successfully.');
    }

    public function update(Request $request, Project $project, MediaUploadService $media, PortfolioDataService $portfolioData): RedirectResponse
    {
        $userId = $request->user()->id;
        abort_if($project->user_id !== $userId, 403);

        $validated = $this->validateProject($request, $userId);

        $thumbnail = $project->thumbnail;
        if ($request->boolean('remove_thumbnail') && $thumbnail) {
            $media->delete($thumbnail);
            $thumbnail = null;
        }
        if ($request->hasFile('thumbnail')) {
            $thumbnail = $media->upload($request->file('thumbnail'), 'projects', $thumbnail, 1400);
        }

        $project->update([
            'project_category_id' => ($validated['project_category_id'] ?? null) ?: null,
            'title' => $validated['title'],
            'slug' => $this->uniqueProjectSlug($userId, $validated['title'], $project->id),
            'short_description' => $validated['short_description'],
            'detailed_description' => $validated['detailed_description'] ?? null,
            'thumbnail' => $thumbnail,
            'github_url' => $validated['github_url'] ?? null,
            'live_url' => $validated['live_url'] ?? null,
            'is_featured' => $request->boolean('is_featured'),
            'is_published' => $request->boolean('is_published', true),
        ]);

        $this->syncTechnologies($project, $validated['technologies'] ?? []);
        $this->appendScreenshots($project, $request, $media);

        $portfolioData->clearCache($userId);

        return back()->with('success', 'Project updated successfully.');
    }

    public function destroy(Request $request, Project $project, MediaUploadService $media, PortfolioDataService $portfolioData): RedirectResponse
    {
        $userId = $request->user()->id;
        abort_if($project->user_id !== $userId, 403);

        $media->delete($project->thumbnail);
        foreach ($project->images as $img) {
            $media->delete($img->image_path);
        }
        $project->delete();

        $portfolioData->clearCache($userId);

        return back()->with('success', 'Project deleted.');
    }

    public function destroyImage(Request $request, ProjectImage $image, MediaUploadService $media, PortfolioDataService $portfolioData): RedirectResponse
    {
        $userId = $request->user()->id;
        abort_if($image->project?->user_id !== $userId, 403);

        $media->delete($image->image_path);
        $image->delete();

        $portfolioData->clearCache($userId);

        return back()->with('success', 'Screenshot removed.');
    }

    public function reorder(Request $request, PortfolioDataService $portfolioData): RedirectResponse
    {
        $userId = $request->user()->id;

        $validated = $request->validate([
            'ids' => ['required', 'array'],
            'ids.*' => ['integer'],
        ]);

        foreach ($validated['ids'] as $index => $id) {
            Project::where('user_id', $userId)->whereKey($id)->update(['display_order' => $index + 1]);
        }

        $portfolioData->clearCache($userId);

        return back()->with('success', 'Projects reordered.');
    }

    public function togglePublish(Request $request, Project $project, PortfolioDataService $portfolioData): RedirectResponse
    {
        $userId = $request->user()->id;
        abort_if($project->user_id !== $userId, 403);

        $project->update(['is_published' => ! $project->is_published]);
        $portfolioData->clearCache($userId);

        return back()->with('success', $project->is_published ? 'Project published.' : 'Project moved to drafts.');
    }

    public function toggleFeatured(Request $request, Project $project, PortfolioDataService $portfolioData): RedirectResponse
    {
        $userId = $request->user()->id;
        abort_if($project->user_id !== $userId, 403);

        $project->update(['is_featured' => ! $project->is_featured]);
        $portfolioData->clearCache($userId);

        return back()->with('success', $project->is_featured ? 'Project marked as featured.' : 'Project unfeatured.');
    }

    /**
     * @return array<string, mixed>
     */
    private function validateProject(Request $request, int $userId): array
    {
        return $request->validate([
            'project_category_id' => [
                'nullable',
                'integer',
                Rule::exists('project_categories', 'id')->where('user_id', $userId),
            ],
            'title' => ['required', 'string', 'max:160'],
            'short_description' => ['required', 'string', 'max:600'],
            'detailed_description' => ['nullable', 'string', 'max:10000'],
            'github_url' => ['nullable', 'url', 'max:255'],
            'live_url' => ['nullable', 'url', 'max:255'],
            'is_featured' => ['boolean'],
            'is_published' => ['boolean'],
            'remove_thumbnail' => ['boolean'],
            'thumbnail' => ['nullable', 'image', 'mimes:jpg,jpeg,png,webp', 'max:5120'],
            'screenshots' => ['nullable', 'array', 'max:10'],
            'screenshots.*' => ['image', 'mimes:jpg,jpeg,png,webp', 'max:5120'],
            'technologies' => ['nullable', 'array'],
            'technologies.*' => ['string', 'max:80'],
        ]);
    }

    /**
     * @param  list<string>  $technologies
     */
    private function syncTechnologies(Project $project, array $technologies): void
    {
        $project->technologies()->delete();
        $clean = collect($technologies)
            ->map(fn ($item) => trim((string) $item))
            ->filter()
            ->unique()
            ->values();

        foreach ($clean as $index => $name) {
            $project->technologies()->create([
                'name' => $name,
                'display_order' => $index + 1,
            ]);
        }
    }

    private function appendScreenshots(Project $project, Request $request, MediaUploadService $media): void
    {
        if (! $request->hasFile('screenshots')) {
            return;
        }

        $nextOrder = ((int) $project->images()->max('display_order')) + 1;

        foreach ($request->file('screenshots') as $file) {
            $path = $media->upload($file, 'projects/gallery', null, 1600);
            $project->images()->create([
                'image_path' => $path,
                'display_order' => $nextOrder++,
            ]);
        }
    }

    private function uniqueProjectSlug(int $userId, string $title, ?int $ignoreId = null): string
    {
        $base = Str::slug($title) ?: 'project';
        $slug = $base;
        $counter = 1;

        while (
            Project::where('user_id', $userId)
                ->where('slug', $slug)
                ->when($ignoreId, fn ($q) => $q->where('id', '!=', $ignoreId))
                ->exists()
        ) {
            $slug = "{$base}-{$counter}";
            $counter++;
        }

        return $slug;
    }

    private function uniqueCategorySlug(int $userId, string $name, ?int $ignoreId = null): string
    {
        $base = Str::slug($name) ?: 'category';
        $slug = $base;
        $counter = 1;

        while (
            ProjectCategory::where('user_id', $userId)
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
