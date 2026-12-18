import React, { useState } from 'react';
import { Head, router, useForm } from '@inertiajs/react';
import { Edit3, Plus, Trash2, X } from 'lucide-react';
import { AdminLayout } from '@/Layouts/AdminLayout';
import { ConfirmDialog } from '@/Components/Admin/ConfirmDialog';
import {
    Card,
    Field,
    ImageUploadField,
    PrimaryButton,
    ReorderButtons,
    ToggleSwitch,
    inputClass,
} from '@/Components/Admin/FormControls';
import { moveItem } from '@/Utils/reorder';
import type { Experience } from '@/Types/portfolio';

interface ExperiencePageProps {
    experiences: Experience[];
}

export default function ExperiencePage({ experiences }: ExperiencePageProps) {
    const [editing, setEditing] = useState<Experience | null>(null);
    const [respInput, setRespInput] = useState('');
    const [techInput, setTechInput] = useState('');
    const [deleteTarget, setDeleteTarget] = useState<Experience | null>(null);

    const form = useForm<{
        company_name: string;
        job_title: string;
        employment_type: string;
        start_date: string;
        end_date: string;
        is_current: boolean;
        description: string;
        is_visible: boolean;
        company_logo: File | null;
        remove_company_logo: boolean;
        responsibilities: string[];
        technologies: string[];
    }>({
        company_name: '',
        job_title: '',
        employment_type: 'Full-time',
        start_date: '',
        end_date: '',
        is_current: false,
        description: '',
        is_visible: true,
        company_logo: null,
        remove_company_logo: false,
        responsibilities: [],
        technologies: [],
    });

    const addResponsibility = () => {
        const clean = respInput.trim();
        if (!clean) return;
        form.setData('responsibilities', [...form.data.responsibilities, clean]);
        setRespInput('');
    };

    const addTech = () => {
        const clean = techInput.trim();
        if (!clean || form.data.technologies.includes(clean)) return;
        form.setData('technologies', [...form.data.technologies, clean]);
        setTechInput('');
    };

    const startEdit = (exp: Experience) => {
        setEditing(exp);
        form.setData({
            company_name: exp.company_name,
            job_title: exp.job_title,
            employment_type: exp.employment_type || '',
            start_date: exp.start_date || '',
            end_date: exp.end_date || '',
            is_current: exp.is_current,
            description: exp.description || '',
            is_visible: exp.is_visible,
            company_logo: null,
            remove_company_logo: false,
            responsibilities: exp.responsibilities.map((r) => r.responsibility),
            technologies: exp.technologies.map((t) => t.name),
        });
        window.scrollTo({ top: 0, behavior: 'smooth' });
    };

    const resetForm = () => {
        setEditing(null);
        form.reset();
        setRespInput('');
        setTechInput('');
    };

    const submit = (e: React.FormEvent) => {
        e.preventDefault();
        const url = editing ? `/admin/experience/${editing.id}` : '/admin/experience';
        form.post(url, {
            forceFormData: true,
            preserveScroll: true,
            onSuccess: resetForm,
        });
    };

    const moveRow = (index: number, dir: -1 | 1) => {
        const next = moveItem(experiences, index, dir);
        router.post('/admin/experience/reorder', { ids: next.map((e) => e.id) }, { preserveScroll: true });
    };

    return (
        <AdminLayout
            title="Experience Management"
            subtitle="Manage work history, responsibilities, and technologies used"
        >
            <Head title="Experience Management" />

            <div className="space-y-8">
                <Card
                    title={editing ? `Edit Role: ${editing.job_title}` : 'Add Experience'}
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
                    <form onSubmit={submit} className="space-y-5">
                        <div className="grid gap-5 sm:grid-cols-3">
                            <Field label="Company Name" error={form.errors.company_name} required>
                                <input
                                    type="text"
                                    required
                                    value={form.data.company_name}
                                    onChange={(e) => form.setData('company_name', e.target.value)}
                                    className={inputClass}
                                />
                            </Field>

                            <Field label="Job Title" error={form.errors.job_title} required>
                                <input
                                    type="text"
                                    required
                                    value={form.data.job_title}
                                    onChange={(e) => form.setData('job_title', e.target.value)}
                                    className={inputClass}
                                />
                            </Field>

                            <Field label="Employment Type" error={form.errors.employment_type}>
                                <input
                                    type="text"
                                    value={form.data.employment_type}
                                    onChange={(e) => form.setData('employment_type', e.target.value)}
                                    placeholder="Full-time / Contract / Freelance"
                                    className={inputClass}
                                />
                            </Field>
                        </div>

                        <div className="grid gap-5 sm:grid-cols-3 sm:items-end">
                            <Field label="Start Date" error={form.errors.start_date} required>
                                <input
                                    type="date"
                                    required
                                    value={form.data.start_date}
                                    onChange={(e) => form.setData('start_date', e.target.value)}
                                    className={inputClass}
                                />
                            </Field>

                            <Field label="End Date" error={form.errors.end_date}>
                                <input
                                    type="date"
                                    disabled={form.data.is_current}
                                    value={form.data.is_current ? '' : form.data.end_date}
                                    onChange={(e) => form.setData('end_date', e.target.value)}
                                    className={`${inputClass} disabled:opacity-40`}
                                />
                            </Field>

                            <div className="pb-2">
                                <ToggleSwitch
                                    checked={form.data.is_current}
                                    onChange={(c) => form.setData('is_current', c)}
                                    label="Currently working here"
                                />
                            </div>
                        </div>

                        <Field label="Description" error={form.errors.description}>
                            <textarea
                                rows={3}
                                value={form.data.description}
                                onChange={(e) => form.setData('description', e.target.value)}
                                className={inputClass}
                            />
                        </Field>

                        <Field label="Responsibilities">
                            <div className="flex gap-2">
                                <input
                                    type="text"
                                    value={respInput}
                                    onChange={(e) => setRespInput(e.target.value)}
                                    onKeyDown={(e) => {
                                        if (e.key === 'Enter') {
                                            e.preventDefault();
                                            addResponsibility();
                                        }
                                    }}
                                    placeholder="Add responsibility bullet and press Enter"
                                    className={inputClass}
                                />
                                <button
                                    type="button"
                                    onClick={addResponsibility}
                                    className="rounded-xl border border-[#303238] bg-[#101114] px-4 text-xs font-semibold text-white hover:border-[var(--accent)]"
                                >
                                    Add
                                </button>
                            </div>
                            {form.data.responsibilities.length > 0 && (
                                <ul className="mt-2.5 space-y-1.5">
                                    {form.data.responsibilities.map((resp, idx) => (
                                        <li
                                            key={idx}
                                            className="flex items-center justify-between gap-2 rounded-lg border border-[#303238] bg-[#101114] px-3 py-2 text-xs text-white"
                                        >
                                            <span>{resp}</span>
                                            <button
                                                type="button"
                                                onClick={() =>
                                                    form.setData(
                                                        'responsibilities',
                                                        form.data.responsibilities.filter((_, i) => i !== idx)
                                                    )
                                                }
                                                className="text-red-400"
                                            >
                                                <X className="h-3.5 w-3.5" />
                                            </button>
                                        </li>
                                    ))}
                                </ul>
                            )}
                        </Field>

                        <Field label="Technologies Used">
                            <div className="flex gap-2">
                                <input
                                    type="text"
                                    value={techInput}
                                    onChange={(e) => setTechInput(e.target.value)}
                                    onKeyDown={(e) => {
                                        if (e.key === 'Enter') {
                                            e.preventDefault();
                                            addTech();
                                        }
                                    }}
                                    placeholder="Add technology and press Enter"
                                    className={inputClass}
                                />
                                <button
                                    type="button"
                                    onClick={addTech}
                                    className="rounded-xl border border-[#303238] bg-[#101114] px-4 text-xs font-semibold text-white hover:border-[var(--accent)]"
                                >
                                    Add
                                </button>
                            </div>
                            {form.data.technologies.length > 0 && (
                                <div className="mt-2.5 flex flex-wrap gap-2">
                                    {form.data.technologies.map((tech) => (
                                        <span
                                            key={tech}
                                            className="inline-flex items-center gap-1.5 rounded-lg border border-[#303238] bg-[#101114] px-2.5 py-1 text-xs text-white"
                                        >
                                            {tech}
                                            <button
                                                type="button"
                                                onClick={() =>
                                                    form.setData(
                                                        'technologies',
                                                        form.data.technologies.filter((t) => t !== tech)
                                                    )
                                                }
                                                className="text-[#B7BAC2] hover:text-red-400"
                                            >
                                                <X className="h-3 w-3" />
                                            </button>
                                        </span>
                                    ))}
                                </div>
                            )}
                        </Field>

                        <ImageUploadField
                            label="Company Logo"
                            currentPath={editing?.company_logo}
                            file={form.data.company_logo}
                            removed={form.data.remove_company_logo}
                            onFileChange={(file) => {
                                form.setData('company_logo', file);
                                if (file) form.setData('remove_company_logo', false);
                            }}
                            onRemove={() => form.setData('remove_company_logo', true)}
                            error={form.errors.company_logo}
                        />

                        <div className="flex flex-wrap items-center justify-between gap-4 border-t border-[#303238] pt-4">
                            <ToggleSwitch
                                checked={form.data.is_visible}
                                onChange={(c) => form.setData('is_visible', c)}
                                label="Visible on public website"
                            />
                            <PrimaryButton type="submit" disabled={form.processing}>
                                <Plus className="h-4 w-4" />
                                {editing ? 'Update Experience' : 'Add Experience'}
                            </PrimaryButton>
                        </div>
                    </form>
                </Card>

                <Card title={`Experience Entries (${experiences.length})`}>
                    <div className="space-y-3">
                        {experiences.map((exp, idx) => (
                            <div
                                key={exp.id}
                                className="flex flex-wrap items-center justify-between gap-4 rounded-xl border border-[#303238] bg-[#101114] p-4"
                            >
                                <div>
                                    <div className="flex items-center gap-2">
                                        <h3 className="font-bold text-white">{exp.job_title}</h3>
                                        {!exp.is_visible && (
                                            <span className="rounded bg-[#303238] px-2 py-0.5 text-[10px] text-[#B7BAC2]">
                                                Hidden
                                            </span>
                                        )}
                                    </div>
                                    <p className="text-xs text-[var(--accent)]">
                                        {exp.company_name} · {exp.start_date} —{' '}
                                        {exp.is_current ? 'Present' : exp.end_date}
                                    </p>
                                </div>

                                <div className="flex items-center gap-2">
                                    <ReorderButtons
                                        index={idx}
                                        total={experiences.length}
                                        onMove={(dir) => moveRow(idx, dir)}
                                    />
                                    <button
                                        type="button"
                                        onClick={() => startEdit(exp)}
                                        className="rounded-lg border border-[#303238] p-1.5 text-[#B7BAC2] hover:text-white"
                                    >
                                        <Edit3 className="h-4 w-4" />
                                    </button>
                                    <button
                                        type="button"
                                        onClick={() => setDeleteTarget(exp)}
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
                title="Delete Experience Entry"
                message={`Delete "${deleteTarget?.job_title}" at ${deleteTarget?.company_name}?`}
                onConfirm={() => {
                    if (!deleteTarget) return;
                    router.delete(`/admin/experience/${deleteTarget.id}`, {
                        preserveScroll: true,
                        onFinish: () => setDeleteTarget(null),
                    });
                }}
                onCancel={() => setDeleteTarget(null)}
            />
        </AdminLayout>
    );
}
