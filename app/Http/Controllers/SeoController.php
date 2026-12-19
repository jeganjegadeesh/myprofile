<?php

namespace App\Http\Controllers;

use App\Models\Admin;
use App\Services\PortfolioDataService;
use Illuminate\Http\Response;

class SeoController extends Controller
{
    public function sitemap(PortfolioDataService $portfolioData): Response
    {
        $primary = $portfolioData->resolvePrimaryOwner();
        $users = Admin::where('is_active', true)->orderBy('id')->get();

        $urls = [];
        if ($primary) {
            $urls[] = [
                'loc' => htmlspecialchars(url('/'), ENT_XML1, 'UTF-8'),
                'lastmod' => ($primary->updated_at ?? now())->toAtomString(),
                'priority' => '1.0',
            ];
        }

        foreach ($users as $user) {
            if ($primary && $user->id === $primary->id) {
                continue;
            }
            if ($user->slug) {
                $urls[] = [
                    'loc' => htmlspecialchars(url('/' . $user->slug), ENT_XML1, 'UTF-8'),
                    'lastmod' => ($user->updated_at ?? now())->toAtomString(),
                    'priority' => '0.8',
                ];
            }
        }

        $entries = collect($urls)->map(fn ($u) => <<<XML
    <url>
        <loc>{$u['loc']}</loc>
        <lastmod>{$u['lastmod']}</lastmod>
        <changefreq>weekly</changefreq>
        <priority>{$u['priority']}</priority>
    </url>
XML)->implode("\n");

        $xml = <<<XML
<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
{$entries}
</urlset>
XML;

        return response($xml, 200, ['Content-Type' => 'application/xml; charset=UTF-8']);
    }

    public function robots(): Response
    {
        $sitemapUrl = url('/sitemap.xml');
        $content = <<<TXT
User-agent: *
Allow: /
Disallow: /admin

Sitemap: {$sitemapUrl}
TXT;

        return response($content, 200, ['Content-Type' => 'text/plain; charset=UTF-8']);
    }
}
