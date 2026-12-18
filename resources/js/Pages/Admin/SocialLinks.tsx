import React, { useState } from 'react';
import { Head, router, useForm } from '@inertiajs/react';
import { Edit3, ExternalLink, Plus, Trash2, X } from 'lucide-react';
import { AdminLayout } from '@/Layouts/AdminLayout';
import { ConfirmDialog } from '@/Components/Admin/ConfirmDialog';
import {
    Card,
    Field,
    IconPicker,
    PrimaryButton,
    ReorderButtons,
    ToggleSwitch,
    inputClass,
} from '@/Components/Admin/FormControls';
import { DynamicIcon } from '@/Components/DynamicIcon';
import { moveItem } from '@/Utils/reorder';
import type { SocialLink } from '@/Types/portfolio';

interface SocialLinksPageProps {
    socialLinks: SocialLink[];
}

export default function SocialLinksPage({ socialLinks }: SocialLinksPageProps) {
    const [editing, setEditing] = useState<SocialLink | null>(null);
    const [deleteTarget, setDeleteTarget] = useState<SocialLink | null>(null);

    const form = useForm({
        platform_name: '',
        url: '',
        icon: 'Github',
        is_visible: true,
    });

    const startEdit = (link: SocialLink) => {
        setEditing(link);
        form.setData({
            platform_name: link.platform_name,
            url: link.url,
            icon: link.icon || 'Globe',
            is_visible: link.is_visible,
        });
    };

    const resetForm = () => {
        setEditing(null);
        form.reset();
    };

    const submit = (e: React.FormEvent) => {
        e.preventDefault();
        if (editing) {
            form.put(`/admin/social-links/${editing.id}`, {
                preserveScroll: true,
                onSuccess: resetForm,
            });
        } else {
            form.post('/admin/social-links', {
                preserveScroll: true,
                onSuccess: () => form.reset(),
            });
        }
    };

    const moveRow = (index: number, dir: -1 | 1) => {
        const next = moveItem(socialLinks, index, dir);
        router.post('/admin/social-links/reorder', { ids: next.map((s) => s.id) }, { preserveScroll: true });
    };

    return (
        <AdminLayout title="Social Links Management" subtitle="Manage social profiles and custom external links">
            <Head title="Social Links Management" />

            <div className="space-y-8">
                <Card
                    title={editing ? `Edit: ${editing.platform_name}` : 'Add Social Link'}
                    actions={
                        editing ? (
                            <button
                                type="button"
                                onClick={resetForm}
                                className="inline-flex items-center gap-1 rounded-xl border border-[#303238] px-3 py-1.5 text-xs text-[#B7BAC2] hover:text-white"
                            >
                                <X className="h-3.5 w-3.5" />
                                Cancel Edit
                            </button>
                        ) : undefined
                    }
                >
                    <form onSubmit={submit} className="space-y-4">
                        <div className="grid gap-4 sm:grid-cols-3">
                            <Field label="Platform Name" error={form.errors.platform_name} required>
                                <input
                                    type="text"
                                    required
                                    value={form.data.platform_name}
                                    onChange={(e) => form.setData('platform_name', e.target.value)}
                                    placeholder="GitHub / LinkedIn / Blog"
                                    className={inputClass}
                                />
                            </Field>

                            <Field label="Profile URL" error={form.errors.url} required>
                                <input
                                    type="url"
                                    required
                                    value={form.data.url}
                                    onChange={(e) => form.setData('url', e.target.value)}
                                    placeholder="https://github.com/username"
                                    className={inputClass}
                                />
                            </Field>

                            <Field label="Icon" error={form.errors.icon}>
                                <IconPicker
                                    value={form.data.icon}
                                    onChange={(v) => form.setData('icon', v)}
                                />
                            </Field>
                        </div>

                        <div className="flex flex-wrap items-center justify-between gap-4 pt-2">
                            <ToggleSwitch
                                checked={form.data.is_visible}
                                onChange={(c) => form.setData('is_visible', c)}
                                label="Visible on public website"
                            />
                            <PrimaryButton type="submit" disabled={form.processing}>
                                <Plus className="h-4 w-4" />
                                {editing ? 'Update Link' : 'Add Social Link'}
                            </PrimaryButton>
                        </div>
                    </form>
                </Card>

                <Card title={`Social Links (${socialLinks.length})`}>
                    <div className="space-y-3">
                        {socialLinks.map((link, idx) => (
                            <div
                                key={link.id}
                                className="flex flex-wrap items-center justify-between gap-4 rounded-xl border border-[#303238] bg-[#101114] p-4"
                            >
                                <div className="flex items-center gap-3">
                                    <span className="text-[var(--accent)]">
                                        <DynamicIcon name={link.icon} className="h-5 w-5" />
                                    </span>
                                    <div>
                                        <div className="flex items-center gap-2">
                                            <p className="font-semibold text-white">{link.platform_name}</p>
                                            {!link.is_visible && (
                                                <span className="rounded bg-[#303238] px-2 py-0.5 text-[10px] text-[#B7BAC2]">
                                                    Hidden
                                                </span>
                                            )}
                                        </div>
                                        <a
                                            href={link.url}
                                            target="_blank"
                                            rel="noopener noreferrer"
                                            className="inline-flex items-center gap-1 text-xs text-[#B7BAC2] hover:text-[var(--accent)]"
                                        >
                                            {link.url}
                                            <ExternalLink className="h-3 w-3" />
                                        </a>
                                    </div>
                                </div>

                                <div className="flex items-center gap-2">
                                    <ReorderButtons
                                        index={idx}
                                        total={socialLinks.length}
                                        onMove={(dir) => moveRow(idx, dir)}
                                    />
                                    <button
                                        type="button"
                                        onClick={() => startEdit(link)}
                                        className="rounded-lg border border-[#303238] p-1.5 text-[#B7BAC2] hover:text-white"
                                    >
                                        <Edit3 className="h-4 w-4" />
                                    </button>
                                    <button
                                        type="button"
                                        onClick={() => setDeleteTarget(link)}
                                        className="rounded-lg border border-[#303238] p-1.5 text-red-400 hover:border-red-500/60"
                                    >
                                        <Trash2 className="h-4 w-4" />
                                    </button>
                                </div>
                            </div>
                        ))}
                    </div>
                </Card>
            </div>

            <ConfirmDialog
                open={Boolean(deleteTarget)}
                title="Delete Social Link"
                message={`Delete "${deleteTarget?.platform_name}"?`}
                onConfirm={() => {
                    if (!deleteTarget) return;
                    router.delete(`/admin/social-links/${deleteTarget.id}`, {
                        preserveScroll: true,
                        onFinish: () => setDeleteTarget(null),
                    });
                }}
                onCancel={() => setDeleteTarget(null)}
            />
        </AdminLayout>
    );
}
