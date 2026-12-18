<?php

namespace App\Http\Controllers\Admin;

use App\Http\Controllers\Controller;
use App\Models\ContactMessage;
use Illuminate\Http\RedirectResponse;
use Inertia\Inertia;
use Inertia\Response;

class ContactMessageController extends Controller
{
    public function index(): Response
    {
        return Inertia::render('Admin/Messages', [
            'messages' => ContactMessage::latest()->get(),
        ]);
    }

    public function toggleRead(ContactMessage $message): RedirectResponse
    {
        $isRead = ! $message->is_read;

        $message->update([
            'is_read' => $isRead,
            'read_at' => $isRead ? now() : null,
        ]);

        return back()->with('success', $isRead ? 'Marked as read.' : 'Marked as unread.');
    }

    public function destroy(ContactMessage $message): RedirectResponse
    {
        $message->delete();

        return back()->with('success', 'Message deleted.');
    }
}
