import React, { useState } from 'react';
import { Head, router, useForm } from '@inertiajs/react';
import { Edit3, Plus, Search, Trash2, X } from 'lucide-react';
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
import type { Skill, SkillCategory } from '@/Types/portfolio';

interface SkillsPageProps {
    categories: SkillCategory[];
}

export default function SkillsPage({ categories }: SkillsPageProps) {
    const [search, setSearch] = useState('');
    const [editingCategory, setEditingCategory] = useState<SkillCategory | null>(null);
    const categoryForm = useForm({
        name: '',
        description: '',
        is_active: true,
    });

    const [editingSkill, setEditingSkill] = useState<Skill | null>(null);
    const skillForm = useForm<{
        skill_category_id: string;
        name: string;
        icon: string;
        icon_file: File | null;
        remove_icon_file: boolean;
        proficiency: string;
        is_active: boolean;
    }>({
        skill_category_id: categories[0]?.id ? String(categories[0].id) : '',
        name: '',
        icon: 'Code2',
        icon_file: null,
        remove_icon_file: false,
        proficiency: '85',
        is_active: true,
    });

    const [deleteTarget, setDeleteTarget] = useState<{
        type: 'category' | 'skill';
        id: number;
        name: string;
    } | null>(null);

    const submitCategory = (e: React.FormEvent) => {
        e.preventDefault();
        if (editingCategory) {
            categoryForm.put(`/admin/skill-categories/${editingCategory.id}`, {
                preserveScroll: true,
                onSuccess: () => {
                    setEditingCategory(null);
                    categoryForm.reset();
                },
            });
        } else {
            categoryForm.post('/admin/skill-categories', {
                preserveScroll: true,
                onSuccess: () => categoryForm.reset(),
            });
        }
    };

    const submitSkill = (e: React.FormEvent) => {
        e.preventDefault();
        const url = editingSkill ? `/admin/skills/${editingSkill.id}` : '/admin/skills';
        skillForm.post(url, {
            forceFormData: true,
            preserveScroll: true,
            onSuccess: () => {
                setEditingSkill(null);
                skillForm.reset();
                skillForm.setData('skill_category_id', categories[0]?.id ? String(categories[0].id) : '');
            },
        });
    };

    const startEditSkill = (skill: Skill) => {
        setEditingSkill(skill);
        skillForm.setData({
            skill_category_id: String(skill.skill_category_id),
            name: skill.name,
            icon: skill.icon_type === 'lucide' && skill.icon ? skill.icon : 'Code2',
            icon_file: null,
            remove_icon_file: false,
            proficiency: skill.proficiency !== null ? String(skill.proficiency) : '',
            is_active: skill.is_active,
        });
    };

    const moveCategory = (index: number, dir: -1 | 1) => {
        const next = moveItem(categories, index, dir);
        router.post('/admin/skill-categories/reorder', { ids: next.map((c) => c.id) }, { preserveScroll: true });
    };

    const moveSkill = (category: SkillCategory, index: number, dir: -1 | 1) => {
        const next = moveItem(category.skills, index, dir);
        router.post('/admin/skills/reorder', { ids: next.map((s) => s.id) }, { preserveScroll: true });
    };

    const confirmDelete = () => {
        if (!deleteTarget) return;
        const url =
            deleteTarget.type === 'category'
                ? `/admin/skill-categories/${deleteTarget.id}`
                : `/admin/skills/${deleteTarget.id}`;
        router.delete(url, { preserveScroll: true, onFinish: () => setDeleteTarget(null) });
    };

    const q = search.trim().toLowerCase();

    return (
        <AdminLayout title="Skills Management" subtitle="Organize skill categories, icons, and proficiency levels">
            <Head title="Skills Management" />

            <div className="space-y-8">
                <div className="grid gap-6 lg:grid-cols-12">
                    {/* Category Form */}
                    <div className="lg:col-span-5">
                        <Card title={editingCategory ? 'Edit Category' : 'Add Skill Category'}>
                            <form onSubmit={submitCategory} className="space-y-4">
                                <Field label="Category Name" error={categoryForm.errors.name} required>
                                    <input
                                        type="text"
                                        required
                                        value={categoryForm.data.name}
                                        onChange={(e) => categoryForm.setData('name', e.target.value)}
                                        placeholder="Frontend Development"
                                        className={inputClass}
                                    />
                                </Field>

                                <Field label="Description" error={categoryForm.errors.description}>
                                    <input
                                        type="text"
                                        value={categoryForm.data.description}
                                        onChange={(e) => categoryForm.setData('description', e.target.value)}
                                        className={inputClass}
                                    />
                                </Field>

                                <ToggleSwitch
                                    checked={categoryForm.data.is_active}
                                    onChange={(c) => categoryForm.setData('is_active', c)}
                                    label="Active category"
                                />

                                <div className="flex gap-2">
                                    <PrimaryButton type="submit" disabled={categoryForm.processing}>
                                        <Plus className="h-4 w-4" />
                                        {editingCategory ? 'Update Category' : 'Add Category'}
                                    </PrimaryButton>
                                    {editingCategory && (
                                        <button
                                            type="button"
                                            onClick={() => {
                                                setEditingCategory(null);
                                                categoryForm.reset();
                                            }}
                                            className="rounded-xl border border-[#303238] px-4 py-2 text-xs text-[#B7BAC2] hover:text-white"
                                        >
                                            Cancel
                                        </button>
                                    )}
                                </div>
                            </form>
                        </Card>
                    </div>

                    {/* Skill Form */}
                    <div className="lg:col-span-7">
                        <Card title={editingSkill ? 'Edit Skill' : 'Add Skill'}>
                            <form onSubmit={submitSkill} className="space-y-4">
                                <div className="grid gap-4 sm:grid-cols-2">
                                    <Field label="Category" error={skillForm.errors.skill_category_id} required>
                                        <select
                                            required
                                            value={skillForm.data.skill_category_id}
                                            onChange={(e) =>
                                                skillForm.setData('skill_category_id', e.target.value)
                                            }
                                            className={inputClass}
                                        >
                                            <option value="">Select category...</option>
                                            {categories.map((cat) => (
                                                <option key={cat.id} value={cat.id}>
                                                    {cat.name}
                                                </option>
                                            ))}
                                        </select>
                                    </Field>

                                    <Field label="Skill Name" error={skillForm.errors.name} required>
                                        <input
                                            type="text"
                                            required
                                            value={skillForm.data.name}
                                            onChange={(e) => skillForm.setData('name', e.target.value)}
                                            placeholder="TypeScript"
                                            className={inputClass}
                                        />
                                    </Field>

                                    <Field label="Lucide Icon" error={skillForm.errors.icon}>
                                        <IconPicker
                                            value={skillForm.data.icon}
                                            onChange={(v) => skillForm.setData('icon', v)}
                                        />
                                    </Field>

                                    <Field
                                        label="Proficiency % (Optional)"
                                        error={skillForm.errors.proficiency}
                                    >
                                        <input
                                            type="number"
                                            min={1}
                                            max={100}
                                            value={skillForm.data.proficiency}
                                            onChange={(e) => skillForm.setData('proficiency', e.target.value)}
                                            placeholder="90"
                                            className={inputClass}
                                        />
                                    </Field>
                                </div>

                                <ImageUploadField
                                    label="Or Upload Custom Skill Icon (overrides Lucide icon)"
                                    currentPath={editingSkill?.icon_type === 'image' ? editingSkill.icon : null}
                                    file={skillForm.data.icon_file}
                                    removed={skillForm.data.remove_icon_file}
                                    onFileChange={(file) => {
                                        skillForm.setData('icon_file', file);
                                        if (file) skillForm.setData('remove_icon_file', false);
                                    }}
                                    onRemove={() => skillForm.setData('remove_icon_file', true)}
                                    error={skillForm.errors.icon_file}
                                />

                                <div className="flex flex-wrap items-center justify-between gap-3">
                                    <ToggleSwitch
                                        checked={skillForm.data.is_active}
                                        onChange={(c) => skillForm.setData('is_active', c)}
                                        label="Active skill"
                                    />
                                    <div className="flex gap-2">
                                        {editingSkill && (
                                            <button
                                                type="button"
                                                onClick={() => {
                                                    setEditingSkill(null);
                                                    skillForm.reset();
                                                }}
                                                className="inline-flex items-center gap-1 rounded-xl border border-[#303238] px-4 py-2 text-xs text-[#B7BAC2] hover:text-white"
                                            >
                                                <X className="h-3.5 w-3.5" />
                                                Cancel
                                            </button>
                                        )}
                                        <PrimaryButton type="submit" disabled={skillForm.processing}>
                                            <Plus className="h-4 w-4" />
                                            {editingSkill ? 'Update Skill' : 'Add Skill'}
                                        </PrimaryButton>
                                    </div>
                                </div>
                            </form>
                        </Card>
                    </div>
                </div>

                {/* Categories & Skills List */}
                <Card
                    title="Skill Categories & Entries"
                    actions={
                        <div className="relative">
                            <Search className="pointer-events-none absolute left-3 top-2.5 h-4 w-4 text-[#B7BAC2]" />
                            <input
                                type="search"
                                value={search}
                                onChange={(e) => setSearch(e.target.value)}
                                placeholder="Search skills..."
                                className="rounded-xl border border-[#303238] bg-[#101114] py-2 pl-9 pr-3 text-xs text-white placeholder-[#B7BAC2]/50 focus:border-[var(--accent)] focus:outline-none"
                            />
                        </div>
                    }
                >
                    <div className="space-y-6">
                        {categories.map((category, catIdx) => {
                            const filteredSkills = q
                                ? category.skills.filter((s) => s.name.toLowerCase().includes(q))
                                : category.skills;

                            if (q && filteredSkills.length === 0 && !category.name.toLowerCase().includes(q)) {
                                return null;
                            }

                            return (
                                <div
                                    key={category.id}
                                    className="rounded-2xl border border-[#303238] bg-[#101114] p-4 sm:p-5"
                                >
                                    <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#303238] pb-3">
                                        <div>
                                            <div className="flex items-center gap-2">
                                                <h3 className="font-bold text-white">{category.name}</h3>
                                                {!category.is_active && (
                                                    <span className="rounded bg-[#303238] px-2 py-0.5 text-[10px] text-[#B7BAC2]">
                                                        Hidden
                                                    </span>
                                                )}
                                            </div>
                                            {category.description && (
                                                <p className="text-xs text-[#B7BAC2]">{category.description}</p>
                                            )}
                                        </div>

                                        <div className="flex items-center gap-2">
                                            <ReorderButtons
                                                index={catIdx}
                                                total={categories.length}
                                                onMove={(dir) => moveCategory(catIdx, dir)}
                                            />
                                            <button
                                                type="button"
                                                onClick={() => {
                                                    setEditingCategory(category);
                                                    categoryForm.setData({
                                                        name: category.name,
                                                        description: category.description || '',
                                                        is_active: category.is_active,
                                                    });
                                                }}
                                                className="rounded-lg border border-[#303238] p-1.5 text-[#B7BAC2] hover:text-white"
                                            >
                                                <Edit3 className="h-4 w-4" />
                                            </button>
                                            <button
                                                type="button"
                                                onClick={() =>
                                                    setDeleteTarget({
                                                        type: 'category',
                                                        id: category.id,
                                                        name: category.name,
                                                    })
                                                }
                                                className="rounded-lg border border-[#303238] p-1.5 text-red-400 hover:border-red-500/60"
                                            >
                                                <Trash2 className="h-4 w-4" />
                                            </button>
                                        </div>
                                    </div>

                                    <div className="mt-4 space-y-2">
                                        {filteredSkills.length === 0 ? (
                                            <p className="text-xs text-[#B7BAC2]">No skills in this category.</p>
                                        ) : (
                                            filteredSkills.map((skill, idx) => (
                                                <div
                                                    key={skill.id}
                                                    className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-[#303238] bg-[#191B20] px-3.5 py-2.5"
                                                >
                                                    <div className="flex items-center gap-3">
                                                        {skill.icon_type === 'image' && skill.icon ? (
                                                            <img
                                                                src={`/${skill.icon}`}
                                                                alt={skill.name}
                                                                className="h-5 w-5 rounded object-contain"
                                                            />
                                                        ) : (
                                                            <span className="text-[var(--accent)]">
                                                                <DynamicIcon name={skill.icon} className="h-4 w-4" />
                                                            </span>
                                                        )}
                                                        <span className="text-sm font-medium text-white">
                                                            {skill.name}
                                                        </span>
                                                        {skill.proficiency !== null && (
                                                            <span className="font-mono text-xs text-[#B7BAC2]">
                                                                {skill.proficiency}%
                                                            </span>
                                                        )}
                                                        {!skill.is_active && (
                                                            <span className="rounded bg-[#303238] px-2 py-0.5 text-[10px] text-[#B7BAC2]">
                                                                Inactive
                                                            </span>
                                                        )}
                                                    </div>

                                                    <div className="flex items-center gap-2">
                                                        {!q && (
                                                            <ReorderButtons
                                                                index={idx}
                                                                total={category.skills.length}
                                                                onMove={(dir) => moveSkill(category, idx, dir)}
                                                            />
                                                        )}
                                                        <button
                                                            type="button"
                                                            onClick={() => startEditSkill(skill)}
                                                            className="rounded-lg border border-[#303238] p-1.5 text-[#B7BAC2] hover:text-white"
                                                        >
                                                            <Edit3 className="h-4 w-4" />
                                                        </button>
                                                        <button
                                                            type="button"
                                                            onClick={() =>
                                                                setDeleteTarget({
                                                                    type: 'skill',
                                                                    id: skill.id,
                                                                    name: skill.name,
                                                                })
                                                            }
                                                            className="rounded-lg border border-[#303238] p-1.5 text-red-400 hover:border-red-500/60"
                                                        >
                                                            <Trash2 className="h-4 w-4" />
                                                        </button>
                                                    </div>
                                                </div>
                                            ))
                                        )}
                                    </div>
                                </div>
                            );
                        })}
                    </div>
                </Card>
            </div>

            <ConfirmDialog
                open={Boolean(deleteTarget)}
                title="Confirm Deletion"
                message={`Delete "${deleteTarget?.name}"?`}
                onConfirm={confirmDelete}
                onCancel={() => setDeleteTarget(null)}
            />
        </AdminLayout>
    );
}
