<?php

namespace App\Http\Controllers;

use App\Mail\ContactMessageNotification;
use App\Models\Admin;
use App\Models\ContactMessage;
use App\Models\Profile;
use App\Models\WebsiteSetting;
use App\Services\PortfolioDataService;
use Illuminate\Http\RedirectResponse;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Log;
use Illuminate\Support\Facades\Mail;

class ContactController extends Controller
{
    public function store(Request $request, PortfolioDataService $portfolioData): RedirectResponse
    {
        $owner = $portfolioData->resolvePrimaryOwner();
        abort_if(! $owner, 404);

        return $this->handleContact($request, $owner);
    }

    public function storeForUser(Request $request, string $slug, PortfolioDataService $portfolioData): RedirectResponse
    {
        $owner = $portfolioData->resolveOwnerBySlug($slug);
        abort_if(! $owner, 404);

        return $this->handleContact($request, $owner);
    }

    private function handleContact(Request $request, Admin $owner): RedirectResponse
    {
        if ($request->filled('website')) {
            return back()->with('success', 'Thank you! Your message has been received.');
        }

        $validated = $request->validate([
            'name' => ['required', 'string', 'min:2', 'max:120'],
            'email' => ['required', 'email', 'max:190'],
            'subject' => ['required', 'string', 'min:2', 'max:180'],
            'message' => ['required', 'string', 'min:10', 'max:5000'],
        ]);

        $contactMessage = ContactMessage::create([
            'user_id' => $owner->id,
            'name' => $validated['name'],
            'email' => $validated['email'],
            'subject' => $validated['subject'],
            'message' => $validated['message'],
            'is_read' => false,
            'ip_address' => $request->ip(),
        ]);

        $recipient = WebsiteSetting::where('user_id', $owner->id)->first()?->contact_email
            ?: Profile::where('user_id', $owner->id)->first()?->professional_email
            ?: $owner->email;

        if ($recipient) {
            try {
                Mail::to($recipient)->send(new ContactMessageNotification($contactMessage));
            } catch (\Throwable $e) {
                Log::warning('Contact notification email failed: ' . $e->getMessage());
            }
        }

        return back()->with('success', 'Your message has been sent successfully. I will get back to you soon.');
    }
}
