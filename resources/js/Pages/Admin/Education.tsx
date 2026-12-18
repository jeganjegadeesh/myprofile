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
import type { Education } from '@/Types/portfolio';

interface EducationPageProps {
    education: Education[];
}

export default function EducationPage({ education }: EducationPageProps) {
    const [editing, setEditing] = useState<Education | null>(null);
    const [deleteTarget, setDeleteTarget] = useState<Education | null>(null);

    const form = useForm<{
        institution_name: string;
        qualification: string;
        field_of_study: string;
        start_year: string;
        completion_year: string;
        grade: string;
        description: string;
        is_visible: boolean;
        institution_logo: File | null;
        remove_institution_logo: boolean;
    }>({
        institution_name: '',
        qualification: '',
        field_of_study: '',
        start_year: '',
        completion_year: '',
        grade: '',
        description: '',
        is_visible: true,
        institution_logo: null,
        remove_institution_logo: false,
    });

    const startEdit = (item: Education) => {
        setEditing(item);
        form.setData({
            institution_name: item.institution_name,
            qualification: item.qualification,
            field_of_study: item.field_of_study || '',
            start_year: item.start_year,
            completion_year: item.completion_year || '',
            grade: item.grade || '',
            description: item.description || '',
            is_visible: item.is_visible,
            institution_logo: null,
            remove_institution_logo: false,
        });
    };

    const resetForm = () => {
        setEditing(null);
        form.reset();
    };

    const submit = (e: React.FormEvent) => {
        e.preventDefault();
        const url = editing ? `/admin/education/${editing.id}` : '/admin/education';
        form.post(url, {
            forceFormData: true,
            preserveScroll: true,
            onSuccess: resetForm,
        });
    };

    const moveRow = (index: number, dir: -1 | 1) => {
        const next = moveItem(education, index, dir);
        router.post('/admin/education/reorder', { ids: next.map((e) => e.id) }, { preserveScroll: true });
    };

    return (
        <AdminLayout title="Education Management" subtitle="Academic qualifications, institutions, and grades">
            <Head title="Education Management" />

            <div className="space-y-8">
                <Card
                    title={editing ? `Edit: ${editing.qualification}` : 'Add Education'}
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
                        <div className="grid gap-5 sm:grid-cols-2">
                            <Field label="Institution Name" error={form.errors.institution_name} required>
                                <input
                                    type="text"
                                    required
                                    value={form.data.institution_name}
                                    onChange={(e) => form.setData('institution_name', e.target.value)}
                                    className={inputClass}
                                />
                            </Field>

                            <Field label="Qualification" error={form.errors.qualification} required>
                                <input
                                    type="text"
                                    required
                                    value={form.data.qualification}
                                    onChange={(e) => form.setData('qualification', e.target.value)}
                                    placeholder="B.E. / B.Tech / M.Sc"
                                    className={inputClass}
                                />
                            </Field>

                            <Field label="Field of Study" error={form.errors.field_of_study}>
                                <input
                                    type="text"
                                    value={form.data.field_of_study}
                                    onChange={(e) => form.setData('field_of_study', e.target.value)}
                                    className={inputClass}
                                />
                            </Field>

                            <Field label="Grade / CGPA (Optional)" error={form.errors.grade}>
                                <input
                                    type="text"
                                    value={form.data.grade}
                                    onChange={(e) => form.setData('grade', e.target.value)}
                                    className={inputClass}
                                />
                            </Field>

                            <Field label="Start Year" error={form.errors.start_year} required>
                                <input
                                    type="text"
                                    required
                                    value={form.data.start_year}
                                    onChange={(e) => form.setData('start_year', e.target.value)}
                                    placeholder="2018"
                                    className={inputClass}
                                />
                            </Field>

                            <Field label="Completion Year" error={form.errors.completion_year}>
                                <input
                                    type="text"
                                    value={form.data.completion_year}
                                    onChange={(e) => form.setData('completion_year', e.target.value)}
                                    placeholder="2022"
                                    className={inputClass}
                                />
                            </Field>
                        </div>

                        <Field label="Description" error={form.errors.description}>
                            <textarea
                                rows={3}
                                value={form.data.description}
                                onChange={(e) => form.setData('description', e.target.value)}
                                className={inputClass}
                            />
                        </Field>

                        <ImageUploadField
                            label="Institution Logo"
                            currentPath={editing?.institution_logo}
                            file={form.data.institution_logo}
                            removed={form.data.remove_institution_logo}
                            onFileChange={(file) => {
                                form.setData('institution_logo', file);
                                if (file) form.setData('remove_institution_logo', false);
                            }}
                            onRemove={() => form.setData('remove_institution_logo', true)}
                            error={form.errors.institution_logo}
                        />

                        <div className="flex flex-wrap items-center justify-between gap-4 border-t border-[#303238] pt-4">
                            <ToggleSwitch
                                checked={form.data.is_visible}
                                onChange={(c) => form.setData('is_visible', c)}
                                label="Visible on public website"
                            />
                            <PrimaryButton type="submit" disabled={form.processing}>
                                <Plus className="h-4 w-4" />
                                {editing ? 'Update Education' : 'Add Education'}
                            </PrimaryButton>
                        </div>
                    </form>
                </Card>

                <Card title={`Education Records (${education.length})`}>
                    <div className="space-y-3">
                        {education.map((edu, idx) => (
                            <div
                                key={edu.id}
                                className="flex flex-wrap items-center justify-between gap-4 rounded-xl border border-[#303238] bg-[#101114] p-4"
                            >
                                <div>
                                    <h3 className="font-bold text-white">{edu.qualification}</h3>
                                    <p className="text-xs text-[#B7BAC2]">
                                        {edu.institution_name} · {edu.start_year} —{' '}
                                        {edu.completion_year || 'Present'}
                                    </p>
                                </div>
                                <div className="flex items-center gap-2">
                                    <ReorderButtons
                                        index={idx}
                                        total={education.length}
                                        onMove={(dir) => moveRow(idx, dir)}
                                    />
                                    <button
                                        type="button"
                                        onClick={() => startEdit(edu)}
                                        className="rounded-lg border border-[#303238] p-1.5 text-[#B7BAC2] hover:text-white"
                                    >
                                        <Edit3 className="h-4 w-4" />
                                    </button>
                                    <button
                                        type="button"
                                        onClick={() => setDeleteTarget(edu)}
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
                title="Delete Education Entry"
                message={`Delete "${deleteTarget?.qualification}" from ${deleteTarget?.institution_name}?`}
                onConfirm={() => {
                    if (!deleteTarget) return;
                    router.delete(`/admin/education/${deleteTarget.id}`, {
                        preserveScroll: true,
                        onFinish: () => setDeleteTarget(null),
                    });
                }}
                onCancel={() => setDeleteTarget(null)}
            />
        </AdminLayout>
    );
}
