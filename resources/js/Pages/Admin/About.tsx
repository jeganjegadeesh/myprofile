import React, { useState } from 'react';
import { Head, router, useForm } from '@inertiajs/react';
import { Edit3, Plus, Save, Trash2, X } from 'lucide-react';
import { AdminLayout } from '@/Layouts/AdminLayout';
import { ConfirmDialog } from '@/Components/Admin/ConfirmDialog';
import {
    Card,
    Field,
    IconPicker,
    ImageUploadField,
    PrimaryButton,
    ReorderButtons,
    ToggleSwitch,
    inputClass,
} from '@/Components/Admin/FormControls';
import { DynamicIcon } from '@/Components/DynamicIcon';
import { moveItem } from '@/Utils/reorder';
import type { AboutHighlight, AboutSectionData, AboutStatistic } from '@/Types/portfolio';

interface AboutPageProps {
    about: AboutSectionData | null;
}

export default function AboutPage({ about }: AboutPageProps) {
    const sectionForm = useForm<{
        section_title: string;
        introduction: string;
        description: string;
        is_visible: boolean;
        about_image: File | null;
        remove_about_image: boolean;
    }>({
        section_title: about?.section_title || 'About Me',
        introduction: about?.introduction || '',
        description: about?.description || '',
        is_visible: about?.is_visible ?? true,
        about_image: null,
        remove_about_image: false,
    });

    const [editingHighlight, setEditingHighlight] = useState<AboutHighlight | null>(null);
    const highlightForm = useForm({
        title: '',
        description: '',
        icon: 'Sparkles',
        is_visible: true,
    });

    const [editingStat, setEditingStat] = useState<AboutStatistic | null>(null);
    const statForm = useForm({
        label: '',
        value: '',
        suffix: '+',
        is_visible: true,
    });

    const [deleteTarget, setDeleteTarget] = useState<{ type: 'highlight' | 'stat'; id: number; name: string } | null>(null);

    const highlights = about?.highlights || [];
    const statistics = about?.statistics || [];

    const submitSection = (e: React.FormEvent) => {
        e.preventDefault();
        sectionForm.post('/admin/about', { forceFormData: true, preserveScroll: true });
    };

    const startEditHighlight = (item: AboutHighlight) => {
        setEditingHighlight(item);
        highlightForm.setData({
            title: item.title,
            description: item.description || '',
            icon: item.icon || 'Sparkles',
            is_visible: item.is_visible,
        });
    };

    const cancelEditHighlight = () => {
        setEditingHighlight(null);
        highlightForm.reset();
    };

    const submitHighlight = (e: React.FormEvent) => {
        e.preventDefault();
        if (editingHighlight) {
            highlightForm.put(`/admin/about/highlights/${editingHighlight.id}`, {
                preserveScroll: true,
                onSuccess: cancelEditHighlight,
            });
        } else {
            highlightForm.post('/admin/about/highlights', {
                preserveScroll: true,
                onSuccess: () => highlightForm.reset(),
            });
        }
    };

    const startEditStat = (stat: AboutStatistic) => {
        setEditingStat(stat);
        statForm.setData({
            label: stat.label,
            value: stat.value,
            suffix: stat.suffix || '',
            is_visible: stat.is_visible,
        });
    };

    const cancelEditStat = () => {
        setEditingStat(null);
        statForm.reset();
    };

    const submitStat = (e: React.FormEvent) => {
        e.preventDefault();
        if (editingStat) {
            statForm.put(`/admin/about/statistics/${editingStat.id}`, {
                preserveScroll: true,
                onSuccess: cancelEditStat,
            });
        } else {
            statForm.post('/admin/about/statistics', {
                preserveScroll: true,
                onSuccess: () => statForm.reset(),
            });
        }
    };

    const moveHighlight = (index: number, dir: -1 | 1) => {
        const next = moveItem(highlights, index, dir);
        router.post('/admin/about/highlights/reorder', { ids: next.map((h) => h.id) }, { preserveScroll: true });
    };

    const moveStat = (index: number, dir: -1 | 1) => {
        const next = moveItem(statistics, index, dir);
        router.post('/admin/about/statistics/reorder', { ids: next.map((s) => s.id) }, { preserveScroll: true });
    };

    const confirmDelete = () => {
        if (!deleteTarget) return;
        const url =
            deleteTarget.type === 'highlight'
                ? `/admin/about/highlights/${deleteTarget.id}`
                : `/admin/about/statistics/${deleteTarget.id}`;
        router.delete(url, {
            preserveScroll: true,
            onFinish: () => setDeleteTarget(null),
        });
    };

    return (
        <AdminLayout title="About Management" subtitle="Story, highlights, and key career statistics">
            <Head title="About Management" />

            <div className="space-y-8">
                <form onSubmit={submitSection}>
                    <Card
                        title="Section Content"
                        actions={
                            <PrimaryButton type="submit" disabled={sectionForm.processing}>
                                <Save className="h-4 w-4" />
                                {sectionForm.processing ? 'Saving...' : 'Save About Section'}
                            </PrimaryButton>
                        }
                    >
                        <div className="grid gap-5 sm:grid-cols-2">
                            <Field label="Section Title" error={sectionForm.errors.section_title} required>
                                <input
                                    type="text"
                                    required
                                    value={sectionForm.data.section_title}
                                    onChange={(e) => sectionForm.setData('section_title', e.target.value)}
                                    className={inputClass}
                                />
                            </Field>

                            <div className="flex items-end pb-2">
                                <ToggleSwitch
                                    checked={sectionForm.data.is_visible}
                                    onChange={(c) => sectionForm.setData('is_visible', c)}
                                    label="About section visible on public portfolio"
                                />
                            </div>
                        </div>

                        <div className="mt-5">
                            <Field label="Introduction" error={sectionForm.errors.introduction}>
                                <input
                                    type="text"
                                    value={sectionForm.data.introduction}
                                    onChange={(e) => sectionForm.setData('introduction', e.target.value)}
                                    className={inputClass}
                                />
                            </Field>
                        </div>

                        <div className="mt-5">
                            <Field label="Detailed Description" error={sectionForm.errors.description}>
                                <textarea
                                    rows={4}
                                    value={sectionForm.data.description}
                                    onChange={(e) => sectionForm.setData('description', e.target.value)}
                                    className={inputClass}
                                />
                            </Field>
                        </div>

                        <div className="mt-5">
                            <ImageUploadField
                                label="About Image (optional; falls back to Profile image)"
                                currentPath={about?.about_image}
                                file={sectionForm.data.about_image}
                                removed={sectionForm.data.remove_about_image}
                                onFileChange={(file) => {
                                    sectionForm.setData('about_image', file);
                                    if (file) sectionForm.setData('remove_about_image', false);
                                }}
                                onRemove={() => sectionForm.setData('remove_about_image', true)}
                                error={sectionForm.errors.about_image}
                            />
                        </div>
                    </Card>
                </form>

                {/* Statistics */}
                <Card title="Statistics" description="Numeric counters displayed in the About section">
                    <form onSubmit={submitStat} className="mb-6 grid gap-4 rounded-xl border border-[#303238] bg-[#101114] p-4 sm:grid-cols-12 sm:items-end">
                        <div className="sm:col-span-4">
                            <Field label="Label" error={statForm.errors.label} required>
                                <input
                                    type="text"
                                    required
                                    value={statForm.data.label}
                                    onChange={(e) => statForm.setData('label', e.target.value)}
                                    placeholder="Years Experience"
                                    className={inputClass}
                                />
                            </Field>
                        </div>
                        <div className="sm:col-span-3">
                            <Field label="Value" error={statForm.errors.value} required>
                                <input
                                    type="text"
                                    required
                                    value={statForm.data.value}
                                    onChange={(e) => statForm.setData('value', e.target.value)}
                                    placeholder="5"
                                    className={inputClass}
                                />
                            </Field>
                        </div>
                        <div className="sm:col-span-2">
                            <Field label="Suffix" error={statForm.errors.suffix}>
                                <input
                                    type="text"
                                    value={statForm.data.suffix}
                                    onChange={(e) => statForm.setData('suffix', e.target.value)}
                                    placeholder="+"
                                    className={inputClass}
                                />
                            </Field>
                        </div>
                        <div className="flex items-center gap-2 sm:col-span-3">
                            <PrimaryButton type="submit" disabled={statForm.processing} className="w-full">
                                <Plus className="h-4 w-4" />
                                {editingStat ? 'Update' : 'Add Stat'}
                            </PrimaryButton>
                            {editingStat && (
                                <button
                                    type="button"
                                    onClick={cancelEditStat}
                                    className="rounded-xl border border-[#303238] p-2.5 text-[#B7BAC2] hover:text-white"
                                >
                                    <X className="h-4 w-4" />
                                </button>
                            )}
                        </div>
                    </form>

                    <div className="space-y-2.5">
                        {statistics.map((stat, idx) => (
                            <div
                                key={stat.id}
                                className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-[#303238] bg-[#101114] px-4 py-3"
                            >
                                <div>
                                    <span className="text-lg font-bold text-[var(--accent)]">
                                        {stat.value}
                                        {stat.suffix}
                                    </span>
                                    <span className="ml-3 text-sm text-white">{stat.label}</span>
                                </div>
                                <div className="flex items-center gap-2">
                                    <ReorderButtons
                                        index={idx}
                                        total={statistics.length}
                                        onMove={(dir) => moveStat(idx, dir)}
                                    />
                                    <button
                                        type="button"
                                        onClick={() => startEditStat(stat)}
                                        className="rounded-lg border border-[#303238] p-1.5 text-[#B7BAC2] hover:text-white"
                                    >
                                        <Edit3 className="h-4 w-4" />
                                    </button>
                                    <button
                                        type="button"
                                        onClick={() =>
                                            setDeleteTarget({ type: 'stat', id: stat.id, name: stat.label })
                                        }
                                        className="rounded-lg border border-[#303238] p-1.5 text-red-400 hover:border-red-500/60"
                                    >
                                        <Trash2 className="h-4 w-4" />
                                    </button>
                                </div>
                            </div>
                        ))}
                    </div>
                </Card>

                {/* Highlights */}
                <Card title="Highlights" description="Key focus areas or engineering principles">
                    <form onSubmit={submitHighlight} className="mb-6 space-y-4 rounded-xl border border-[#303238] bg-[#101114] p-4">
                        <div className="grid gap-4 sm:grid-cols-2">
                            <Field label="Highlight Title" error={highlightForm.errors.title} required>
                                <input
                                    type="text"
                                    required
                                    value={highlightForm.data.title}
                                    onChange={(e) => highlightForm.setData('title', e.target.value)}
                                    placeholder="Architecture First"
                                    className={inputClass}
                                />
                            </Field>
                            <Field label="Icon" error={highlightForm.errors.icon}>
                                <IconPicker
                                    value={highlightForm.data.icon}
                                    onChange={(v) => highlightForm.setData('icon', v)}
                                />
                            </Field>
                        </div>

                        <Field label="Description" error={highlightForm.errors.description}>
                            <input
                                type="text"
                                value={highlightForm.data.description}
                                onChange={(e) => highlightForm.setData('description', e.target.value)}
                                className={inputClass}
                            />
                        </Field>

                        <div className="flex flex-wrap items-center justify-between gap-3">
                            <ToggleSwitch
                                checked={highlightForm.data.is_visible}
                                onChange={(c) => highlightForm.setData('is_visible', c)}
                                label="Visible on public site"
                            />
                            <div className="flex gap-2">
                                {editingHighlight && (
                                    <button
                                        type="button"
                                        onClick={cancelEditHighlight}
                                        className="rounded-xl border border-[#303238] px-4 py-2 text-xs text-[#B7BAC2] hover:text-white"
                                    >
                                        Cancel
                                    </button>
                                )}
                                <PrimaryButton type="submit" disabled={highlightForm.processing}>
                                    <Plus className="h-4 w-4" />
                                    {editingHighlight ? 'Update Highlight' : 'Add Highlight'}
                                </PrimaryButton>
                            </div>
                        </div>
                    </form>

                    <div className="space-y-2.5">
                        {highlights.map((item, idx) => (
                            <div
                                key={item.id}
                                className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-[#303238] bg-[#101114] px-4 py-3"
                            >
                                <div className="flex items-center gap-3">
                                    <span className="text-[var(--accent)]">
                                        <DynamicIcon name={item.icon} className="h-4 w-4" />
                                    </span>
                                    <div>
                                        <p className="text-sm font-semibold text-white">{item.title}</p>
                                        {item.description && (
                                            <p className="text-xs text-[#B7BAC2]">{item.description}</p>
                                        )}
                                    </div>
                                </div>
                                <div className="flex items-center gap-2">
                                    <ReorderButtons
                                        index={idx}
                                        total={highlights.length}
                                        onMove={(dir) => moveHighlight(idx, dir)}
                                    />
                                    <button
                                        type="button"
                                        onClick={() => startEditHighlight(item)}
                                        className="rounded-lg border border-[#303238] p-1.5 text-[#B7BAC2] hover:text-white"
                                    >
                                        <Edit3 className="h-4 w-4" />
                                    </button>
                                    <button
                                        type="button"
                                        onClick={() =>
                                            setDeleteTarget({
                                                type: 'highlight',
                                                id: item.id,
                                                name: item.title,
                                            })
                                        }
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
                title="Confirm Deletion"
                message={`Delete "${deleteTarget?.name}"? This cannot be undone.`}
                onConfirm={confirmDelete}
                onCancel={() => setDeleteTarget(null)}
            />
        </AdminLayout>
    );
}
