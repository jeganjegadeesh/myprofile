<?php

namespace App\Http\Controllers;

use App\Mail\ContactMessageNotification;
use App\Models\ContactMessage;
use App\Models\Profile;
use App\Models\WebsiteSetting;
use Illuminate\Http\RedirectResponse;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Log;
use Illuminate\Support\Facades\Mail;

class ContactController extends Controller
{
    public function store(Request $request): RedirectResponse
    {
        // Honeypot check: bots often fill hidden fields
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
            'name' => $validated['name'],
            'email' => $validated['email'],
            'subject' => $validated['subject'],
            'message' => $validated['message'],
            'is_read' => false,
            'ip_address' => $request->ip(),
        ]);

        $recipient = WebsiteSetting::first()?->contact_email ?: Profile::first()?->professional_email;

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
