import React, { useState } from 'react';
import { Head, router } from '@inertiajs/react';
import { Mail, MailOpen, Search, Trash2 } from 'lucide-react';
import { AdminLayout } from '@/Layouts/AdminLayout';
import { ConfirmDialog } from '@/Components/Admin/ConfirmDialog';
import { Card } from '@/Components/Admin/FormControls';
import type { ContactMessage } from '@/Types/portfolio';

interface MessagesPageProps {
    messages: ContactMessage[];
}

export default function MessagesPage({ messages }: MessagesPageProps) {
    const [search, setSearch] = useState('');
    const [filter, setFilter] = useState<'all' | 'unread' | 'read'>('all');
    const [deleteTarget, setDeleteTarget] = useState<ContactMessage | null>(null);

    const filtered = messages.filter((msg) => {
        const matchesFilter =
            filter === 'all' ||
            (filter === 'unread' && !msg.is_read) ||
            (filter === 'read' && msg.is_read);
        const q = search.trim().toLowerCase();
        const matchesSearch =
            !q ||
            msg.name.toLowerCase().includes(q) ||
            msg.email.toLowerCase().includes(q) ||
            msg.subject.toLowerCase().includes(q) ||
            msg.message.toLowerCase().includes(q);
        return matchesFilter && matchesSearch;
    });

    const unreadCount = messages.filter((m) => !m.is_read).length;

    return (
        <AdminLayout
            title="Contact Messages"
            subtitle={`${messages.length} total submissions · ${unreadCount} unread`}
        >
            <Head title="Contact Messages" />

            <Card
                title="Inbox"
                actions={
                    <div className="flex flex-wrap items-center gap-2">
                        <select
                            value={filter}
                            onChange={(e) => setFilter(e.target.value as 'all' | 'unread' | 'read')}
                            className="rounded-xl border border-[#303238] bg-[#101114] px-3 py-2 text-xs text-white focus:border-[var(--accent)] focus:outline-none"
                        >
                            <option value="all">All ({messages.length})</option>
                            <option value="unread">Unread ({unreadCount})</option>
                            <option value="read">Read ({messages.length - unreadCount})</option>
                        </select>

                        <div className="relative">
                            <Search className="pointer-events-none absolute left-3 top-2.5 h-3.5 w-3.5 text-[#B7BAC2]" />
                            <input
                                type="search"
                                value={search}
                                onChange={(e) => setSearch(e.target.value)}
                                placeholder="Search messages..."
                                className="rounded-xl border border-[#303238] bg-[#101114] py-2 pl-8 pr-3 text-xs text-white focus:border-[var(--accent)] focus:outline-none"
                            />
                        </div>
                    </div>
                }
            >
                {filtered.length === 0 ? (
                    <p className="py-6 text-center text-sm text-[#B7BAC2]">No matching messages found.</p>
                ) : (
                    <div className="space-y-4">
                        {filtered.map((msg) => (
                            <div
                                key={msg.id}
                                className={`rounded-2xl border p-5 transition ${
                                    msg.is_read
                                        ? 'border-[#303238] bg-[#101114]'
                                        : 'border-[var(--accent)]/50 bg-[#101114]'
                                }`}
                            >
                                <div className="flex flex-wrap items-start justify-between gap-3">
                                    <div>
                                        <div className="flex flex-wrap items-center gap-2">
                                            <h3 className="font-bold text-white">{msg.subject}</h3>
                                            {!msg.is_read && (
                                                <span
                                                    className="rounded-full px-2 py-0.5 text-[10px] font-bold"
                                                    style={{
                                                        backgroundColor: 'var(--accent)',
                                                        color: 'var(--accent-fg)',
                                                    }}
                                                >
                                                    New
                                                </span>
                                            )}
                                        </div>
                                        <p className="mt-1 text-xs text-[#B7BAC2]">
                                            From <strong className="text-white">{msg.name}</strong> (
                                            <a
                                                href={`mailto:${msg.email}`}
                                                className="text-[var(--accent)] hover:underline"
                                            >
                                                {msg.email}
                                            </a>
                                            ) · {new Date(msg.created_at).toLocaleString()}
                                        </p>
                                    </div>

                                    <div className="flex items-center gap-2">
                                        <button
                                            type="button"
                                            onClick={() =>
                                                router.patch(`/admin/messages/${msg.id}/read`, {}, { preserveScroll: true })
                                            }
                                            className="inline-flex items-center gap-1.5 rounded-lg border border-[#303238] bg-[#191B20] px-3 py-1.5 text-xs font-medium text-[#B7BAC2] hover:text-white"
                                        >
                                            {msg.is_read ? (
                                                <>
                                                    <Mail className="h-3.5 w-3.5" />
                                                    Mark Unread
                                                </>
                                            ) : (
                                                <>
                                                    <MailOpen className="h-3.5 w-3.5 text-[var(--accent)]" />
                                                    Mark Read
                                                </>
                                            )}
                                        </button>
                                        <button
                                            type="button"
                                            onClick={() => setDeleteTarget(msg)}
                                            className="rounded-lg border border-[#303238] bg-[#191B20] p-1.5 text-red-400 hover:border-red-500/60"
                                        >
                                            <Trash2 className="h-4 w-4" />
                                        </button>
                                    </div>
                                </div>

                                <p className="mt-4 whitespace-pre-line rounded-xl border border-[#303238]/60 bg-[#191B20] p-4 text-sm leading-relaxed text-[#B7BAC2]">
                                    {msg.message}
                                </p>
                            </div>
                        ))}
                    </div>
                )}
            </Card>

            <ConfirmDialog
                open={Boolean(deleteTarget)}
                title="Delete Contact Message"
                message={`Delete message "${deleteTarget?.subject}" from ${deleteTarget?.name}?`}
                onConfirm={() => {
                    if (!deleteTarget) return;
                    router.delete(`/admin/messages/${deleteTarget.id}`, {
                        preserveScroll: true,
                        onFinish: () => setDeleteTarget(null),
                    });
                }}
                onCancel={() => setDeleteTarget(null)}
            />
        </AdminLayout>
    );
}
