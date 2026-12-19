<?php

namespace App\Services;

use App\Models\AboutSection;
use App\Models\Admin;
use App\Models\Certification;
use App\Models\Education;
use App\Models\Experience;
use App\Models\HeroSection;
use App\Models\Profile;
use App\Models\Project;
use App\Models\ProjectCategory;
use App\Models\SkillCategory;
use App\Models\SocialLink;
use App\Models\WebsiteSetting;
use Illuminate\Support\Facades\Cache;

class PortfolioDataService
{
    public static function cacheKey(int $userId): string
    {
        return "portfolio.public_payload.{$userId}";
    }

    public function resolvePrimaryOwner(): ?Admin
    {
        return Admin::query()
            ->where('is_active', true)
            ->orderByDesc('is_primary')
            ->orderBy('id')
            ->first();
    }

    public function resolveOwnerBySlug(string $slug): ?Admin
    {
        return Admin::query()
            ->where('is_active', true)
            ->where('slug', $slug)
            ->first();
    }

    /**
     * Build and cache the public portfolio payload for a specific owner.
     *
     * @return array<string, mixed>
     */
    public function getPublicPayload(Admin $owner): array
    {
        return Cache::remember(self::cacheKey($owner->id), now()->addHours(6), function () use ($owner): array {
            $userId = $owner->id;

            $settings = WebsiteSetting::where('user_id', $userId)->first();
            $profile = Profile::where('user_id', $userId)->first();
            $hero = HeroSection::where('user_id', $userId)->first();
            $about = AboutSection::where('user_id', $userId)
                ->with([
                    'highlights' => fn ($q) => $q->where('is_visible', true)->orderBy('display_order'),
                    'statistics' => fn ($q) => $q->where('is_visible', true)->orderBy('display_order'),
                ])
                ->first();

            $skillCategories = SkillCategory::query()
                ->where('user_id', $userId)
                ->where('is_active', true)
                ->orderBy('display_order')
                ->with(['skills' => fn ($q) => $q->where('is_active', true)->orderBy('display_order')])
                ->get();

            $projectCategories = ProjectCategory::query()
                ->where('user_id', $userId)
                ->where('is_active', true)
                ->orderBy('display_order')
                ->get();

            $projects = Project::query()
                ->where('user_id', $userId)
                ->where('is_published', true)
                ->orderByDesc('is_featured')
                ->orderBy('display_order')
                ->with([
                    'category:id,name,slug',
                    'images' => fn ($q) => $q->orderBy('display_order'),
                    'technologies' => fn ($q) => $q->orderBy('display_order'),
                ])
                ->get();

            $experiences = Experience::query()
                ->where('user_id', $userId)
                ->where('is_visible', true)
                ->orderBy('display_order')
                ->with([
                    'responsibilities' => fn ($q) => $q->orderBy('display_order'),
                    'technologies' => fn ($q) => $q->orderBy('display_order'),
                ])
                ->get();

            $education = Education::query()
                ->where('user_id', $userId)
                ->where('is_visible', true)
                ->orderBy('display_order')
                ->get();

            $certifications = Certification::query()
                ->where('user_id', $userId)
                ->where('is_visible', true)
                ->orderBy('display_order')
                ->get();

            $socialLinks = SocialLink::query()
                ->where('user_id', $userId)
                ->where('is_visible', true)
                ->orderBy('display_order')
                ->get();

            return [
                'owner' => [
                    'id' => $owner->id,
                    'name' => $owner->name,
                    'slug' => $owner->slug,
                    'is_primary' => $owner->is_primary,
                ],
                'contactAction' => $owner->is_primary ? '/contact' : "/{$owner->slug}/contact",
                'settings' => $this->normalizeSettings($settings, $owner),
                'profile' => $profile,
                'hero' => $hero,
                'about' => $about,
                'skillCategories' => $skillCategories,
                'projectCategories' => $projectCategories,
                'projects' => $projects,
                'experiences' => $experiences,
                'education' => $education,
                'certifications' => $certifications,
                'socialLinks' => $socialLinks,
            ];
        });
    }

    /**
     * Server-side SEO and theme variables shared into app.blade.php.
     *
     * @return array<string, mixed>
     */
    public function getSeoProps(?Admin $owner = null): array
    {
        $target = $owner ?? $this->resolvePrimaryOwner();
        $settings = $target ? WebsiteSetting::where('user_id', $target->id)->first() : null;
        $profile = $target ? Profile::where('user_id', $target->id)->first() : null;

        $accent = $settings?->theme_accent_color ?: '#C5F467';
        $title = $settings?->seo_title
            ?: $settings?->website_title
            ?: ($profile ? "{$profile->display_name} — {$profile->professional_title}" : config('app.name'));
        $description = $settings?->seo_description
            ?: $settings?->website_description
            ?: $profile?->short_description
            ?: '';

        return [
            'title' => $title,
            'description' => $description,
            'og_image' => $settings?->og_image,
            'favicon' => $settings?->favicon,
            'accent_color' => $accent,
            'accent_fg' => $this->contrastForeground($accent),
            'design_template' => $settings?->design_template ?: WebsiteSetting::DEFAULT_DESIGN,
        ];
    }

    public function clearCache(int $userId): void
    {
        Cache::forget(self::cacheKey($userId));
    }

    /**
     * @return array<string, mixed>
     */
    public function normalizeSettings(?WebsiteSetting $settings, ?Admin $owner = null): array
    {
        $defaults = WebsiteSetting::defaultSectionConfig();
        $configured = $settings?->section_config ?? [];

        if (! is_array($configured) || count($configured) === 0) {
            $sectionConfig = $defaults;
        } else {
            $byKey = collect($configured)->keyBy('key');
            $ordered = collect($configured)
                ->filter(fn ($item) => is_array($item) && isset($item['key']))
                ->values();

            foreach ($defaults as $def) {
                if (! $byKey->has($def['key'])) {
                    $ordered->push($def);
                }
            }
            $sectionConfig = $ordered->all();
        }

        $accent = $settings?->theme_accent_color ?: '#C5F467';
        $defaultQrUrl = $owner && ! $owner->is_primary ? url('/' . $owner->slug) : url('/');

        return [
            'id' => $settings?->id,
            'website_title' => $settings?->website_title ?? ($owner ? "{$owner->name} Portfolio" : 'Portfolio'),
            'website_description' => $settings?->website_description ?? '',
            'logo' => $settings?->logo,
            'favicon' => $settings?->favicon,
            'theme_accent_color' => $accent,
            'theme_accent_fg' => $this->contrastForeground($accent),
            'design_template' => $settings?->design_template ?: WebsiteSetting::DEFAULT_DESIGN,
            'seo_title' => $settings?->seo_title ?? '',
            'seo_description' => $settings?->seo_description ?? '',
            'og_image' => $settings?->og_image,
            'contact_heading' => $settings?->contact_heading ?? "Let's Connect",
            'contact_description' => $settings?->contact_description ?? '',
            'contact_email' => $settings?->contact_email,
            'footer_text' => $settings?->footer_text ?? '',
            'copyright_text' => $settings?->copyright_text ?? '© ' . date('Y'),
            'section_config' => $sectionConfig,
            'qr_destination_url' => $settings?->qr_destination_url ?: $defaultQrUrl,
        ];
    }

    private function contrastForeground(string $hex): string
    {
        $clean = ltrim(trim($hex), '#');
        if (strlen($clean) === 3) {
            $clean = $clean[0].$clean[0].$clean[1].$clean[1].$clean[2].$clean[2];
        }
        if (strlen($clean) !== 6 || ! ctype_xdigit($clean)) {
            return '#101114';
        }

        $r = hexdec(substr($clean, 0, 2)) / 255;
        $g = hexdec(substr($clean, 2, 2)) / 255;
        $b = hexdec(substr($clean, 4, 2)) / 255;

        $luminance = 0.2126 * $r + 0.7152 * $g + 0.0722 * $b;

        return $luminance > 0.55 ? '#101114' : '#FFFFFF';
    }
}
