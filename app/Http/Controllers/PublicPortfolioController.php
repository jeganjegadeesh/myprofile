<?php

namespace App\Http\Controllers;

use App\Services\PortfolioDataService;
use Inertia\Inertia;
use Inertia\Response;

class PublicPortfolioController extends Controller
{
    public function index(PortfolioDataService $portfolioData): Response
    {
        return Inertia::render('Home', [
            'portfolio' => $portfolioData->getPublicPayload(),
        ]);
    }
}
