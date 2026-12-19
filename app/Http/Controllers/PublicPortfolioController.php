<?php

namespace App\Http\Controllers;

use App\Services\PortfolioDataService;
use Inertia\Inertia;
use Inertia\Response;

class PublicPortfolioController extends Controller
{
    public function index(PortfolioDataService $portfolioData): Response
    {
        $owner = $portfolioData->resolvePrimaryOwner();
        abort_if(! $owner, 404, 'No active portfolio found.');

        return Inertia::render('Home', [
            'portfolio' => $portfolioData->getPublicPayload($owner),
            'seo' => $portfolioData->getSeoProps($owner),
        ]);
    }

    public function show(string $slug, PortfolioDataService $portfolioData): Response
    {
        $owner = $portfolioData->resolveOwnerBySlug($slug);
        abort_if(! $owner, 404, 'Portfolio not found.');

        return Inertia::render('Home', [
            'portfolio' => $portfolioData->getPublicPayload($owner),
            'seo' => $portfolioData->getSeoProps($owner),
        ]);
    }
}
