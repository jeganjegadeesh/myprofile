<?php

namespace App\Http\Controllers\Admin;

use App\Http\Controllers\Controller;
use App\Models\ContactMessage;
use Illuminate\Http\RedirectResponse;
use Illuminate\Http\Request;
use Inertia\Inertia;
use Inertia\Response;

class ContactMessageController extends Controller
{
    public function index(Request $request): Response
    {
        return Inertia::render('Admin/Messages', [
            'messages' => ContactMessage::where('user_id', $request->user()->id)->latest()->get(),
        ]);
    }

    public function toggleRead(Request $request, ContactMessage $message): RedirectResponse
    {
        abort_if($message->user_id !== $request->user()->id, 403);

        $isRead = ! $message->is_read;

        $message->update([
            'is_read' => $isRead,
            'read_at' => $isRead ? now() : null,
        ]);

        return back()->with('success', $isRead ? 'Marked as read.' : 'Marked as unread.');
    }

    public function destroy(Request $request, ContactMessage $message): RedirectResponse
    {
        abort_if($message->user_id !== $request->user()->id, 403);

        $message->delete();

        return back()->with('success', 'Message deleted.');
    }
}
