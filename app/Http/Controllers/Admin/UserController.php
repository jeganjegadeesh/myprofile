<?php

namespace App\Http\Controllers\Admin;

use App\Http\Controllers\Controller;
use App\Models\Admin;
use App\Services\PortfolioDataService;
use App\Services\UserPortfolioProvisioner;
use Illuminate\Http\RedirectResponse;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Hash;
use Illuminate\Support\Str;
use Illuminate\Validation\Rule;
use Illuminate\Validation\Rules\Password;
use Inertia\Inertia;
use Inertia\Response;

class UserController extends Controller
{
    public function index(): Response
    {
        $users = Admin::query()
            ->orderByDesc('is_primary')
            ->orderBy('id')
            ->with('profile:id,user_id,professional_title')
            ->with('websiteSetting:id,user_id,design_template')
            ->withCount('projects')
            ->get()
            ->map(fn (Admin $u) => [
                'id' => $u->id,
                'name' => $u->name,
                'email' => $u->email,
                'slug' => $u->slug,
                'role' => $u->role,
                'is_active' => $u->is_active,
                'is_primary' => $u->is_primary,
                'projects_count' => $u->projects_count,
                'design_template' => $u->websiteSetting?->design_template ?? 'design_a',
                'professional_title' => $u->profile?->professional_title,
                'public_url' => $u->is_primary ? url('/') : url('/' . $u->slug),
                'created_at' => $u->created_at?->toDateTimeString(),
            ]);

        return Inertia::render('Admin/Users', [
            'users' => $users,
        ]);
    }

    public function store(
        Request $request,
        UserPortfolioProvisioner $provisioner,
        PortfolioDataService $portfolioData
    ): RedirectResponse {
        $request->merge([
            'slug' => Str::slug((string) $request->input('slug', $request->input('name'))),
        ]);

        $validated = $request->validate([
            'name' => ['required', 'string', 'max:120'],
            'email' => ['required', 'email', 'max:190', 'unique:admins,email'],
            'slug' => [
                'required',
                'string',
                'min:2',
                'max:100',
                'alpha_dash',
                Rule::notIn(Admin::RESERVED_SLUGS),
                'unique:admins,slug',
            ],
            'password' => ['required', Password::min(8)],
            'role' => ['required', Rule::in([Admin::ROLE_ADMIN, Admin::ROLE_USER])],
            'is_active' => ['boolean'],
            'is_primary' => ['boolean'],
        ]);

        $isPrimary = $request->boolean('is_primary');
        if ($isPrimary) {
            Admin::where('is_primary', true)->update(['is_primary' => false]);
        }

        $user = Admin::create([
            'name' => $validated['name'],
            'email' => $validated['email'],
            'slug' => $validated['slug'],
            'password' => Hash::make($validated['password']),
            'role' => $validated['role'],
            'is_active' => $request->boolean('is_active', true),
            'is_primary' => $isPrimary,
            'email_verified_at' => now(),
        ]);

        $provisioner->provision($user);
        $portfolioData->clearCache($user->id);

        return back()->with('success', "User {$user->name} created. Public portfolio: /{$user->slug}");
    }

    public function update(Request $request, Admin $user, PortfolioDataService $portfolioData): RedirectResponse
    {
        $request->merge([
            'slug' => Str::slug((string) $request->input('slug', $user->slug)),
        ]);

        $validated = $request->validate([
            'name' => ['required', 'string', 'max:120'],
            'email' => ['required', 'email', 'max:190', Rule::unique('admins', 'email')->ignore($user->id)],
            'slug' => [
                'required',
                'string',
                'min:2',
                'max:100',
                'alpha_dash',
                Rule::notIn(Admin::RESERVED_SLUGS),
                Rule::unique('admins', 'slug')->ignore($user->id),
            ],
            'password' => ['nullable', Password::min(8)],
            'role' => ['required', Rule::in([Admin::ROLE_ADMIN, Admin::ROLE_USER])],
            'is_active' => ['boolean'],
            'is_primary' => ['boolean'],
        ]);

        if ($user->id === $request->user()->id) {
            if ($validated['role'] !== Admin::ROLE_ADMIN) {
                return back()->with('error', 'You cannot remove your own admin role.');
            }
            if (! $request->boolean('is_active', true)) {
                return back()->with('error', 'You cannot deactivate your own account.');
            }
        }

        $isPrimary = $request->boolean('is_primary');
        if ($isPrimary) {
            Admin::where('id', '!=', $user->id)->update(['is_primary' => false]);
        }

        $payload = [
            'name' => $validated['name'],
            'email' => $validated['email'],
            'slug' => $validated['slug'],
            'role' => $validated['role'],
            'is_active' => $request->boolean('is_active', true),
            'is_primary' => $isPrimary,
        ];

        if (! empty($validated['password'])) {
            $payload['password'] = Hash::make($validated['password']);
        }

        $user->update($payload);
        $portfolioData->clearCache($user->id);

        return back()->with('success', "User {$user->name} updated.");
    }

    public function destroy(Request $request, Admin $user, PortfolioDataService $portfolioData): RedirectResponse
    {
        if ($user->id === $request->user()->id) {
            return back()->with('error', 'You cannot delete your own account.');
        }

        $userId = $user->id;
        $user->delete();
        $portfolioData->clearCache($userId);

        return back()->with('success', 'User deleted.');
    }
}
