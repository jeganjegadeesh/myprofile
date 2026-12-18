import React, { useState } from 'react';
import { Head, router, useForm } from '@inertiajs/react';
import { Edit3, Plus, Trash2, X } from 'lucide-react';
import { AdminLayout } from '@/Layouts/AdminLayout';
import { ConfirmDialog } from '@/Components/Admin/ConfirmDialog';
import {
    Card,
    Field,
    FileUploadField,
    PrimaryButton,
    ReorderButtons,
    ToggleSwitch,
    inputClass,
} from '@/Components/Admin/FormControls';
import { moveItem } from '@/Utils/reorder';
import type { Certification } from '@/Types/portfolio';

interface CertificationsPageProps {
    certifications: Certification[];
}

export default function CertificationsPage({ certifications }: CertificationsPageProps) {
    const [editing, setEditing] = useState<Certification | null>(null);
    const [deleteTarget, setDeleteTarget] = useState<Certification | null>(null);

    const form = useForm<{
        name: string;
        issuing_organization: string;
        issue_date: string;
        expiry_date: string;
        credential_url: string;
        description: string;
        is_visible: boolean;
        certificate_file: File | null;
        remove_certificate_file: boolean;
    }>({
        name: '',
        issuing_organization: '',
        issue_date: '',
        expiry_date: '',
        credential_url: '',
        description: '',
        is_visible: true,
        certificate_file: null,
        remove_certificate_file: false,
    });

    const startEdit = (cert: Certification) => {
        setEditing(cert);
        form.setData({
            name: cert.name,
            issuing_organization: cert.issuing_organization,
            issue_date: cert.issue_date || '',
            expiry_date: cert.expiry_date || '',
            credential_url: cert.credential_url || '',
            description: cert.description || '',
            is_visible: cert.is_visible,
            certificate_file: null,
            remove_certificate_file: false,
        });
    };

    const resetForm = () => {
        setEditing(null);
        form.reset();
    };

    const submit = (e: React.FormEvent) => {
        e.preventDefault();
        const url = editing ? `/admin/certifications/${editing.id}` : '/admin/certifications';
        form.post(url, {
            forceFormData: true,
            preserveScroll: true,
            onSuccess: resetForm,
        });
    };

    const moveRow = (index: number, dir: -1 | 1) => {
        const next = moveItem(certifications, index, dir);
        router.post('/admin/certifications/reorder', { ids: next.map((c) => c.id) }, { preserveScroll: true });
    };

    return (
        <AdminLayout
            title="Certifications Management"
            subtitle="Manage professional credentials, certificates, and verification links"
        >
            <Head title="Certifications Management" />

            <div className="space-y-8">
                <Card
                    title={editing ? `Edit: ${editing.name}` : 'Add Certification'}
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
                            <Field label="Certification Name" error={form.errors.name} required>
                                <input
                                    type="text"
                                    required
                                    value={form.data.name}
                                    onChange={(e) => form.setData('name', e.target.value)}
                                    className={inputClass}
                                />
                            </Field>

                            <Field label="Issuing Organization" error={form.errors.issuing_organization} required>
                                <input
                                    type="text"
                                    required
                                    value={form.data.issuing_organization}
                                    onChange={(e) => form.setData('issuing_organization', e.target.value)}
                                    className={inputClass}
                                />
                            </Field>

                            <Field label="Issue Date" error={form.errors.issue_date}>
                                <input
                                    type="date"
                                    value={form.data.issue_date}
                                    onChange={(e) => form.setData('issue_date', e.target.value)}
                                    className={inputClass}
                                />
                            </Field>

                            <Field label="Expiry Date (Optional)" error={form.errors.expiry_date}>
                                <input
                                    type="date"
                                    value={form.data.expiry_date}
                                    onChange={(e) => form.setData('expiry_date', e.target.value)}
                                    className={inputClass}
                                />
                            </Field>
                        </div>

                        <Field label="Credential Verification URL" error={form.errors.credential_url}>
                            <input
                                type="url"
                                value={form.data.credential_url}
                                onChange={(e) => form.setData('credential_url', e.target.value)}
                                placeholder="https://..."
                                className={inputClass}
                            />
                        </Field>

                        <Field label="Description" error={form.errors.description}>
                            <textarea
                                rows={3}
                                value={form.data.description}
                                onChange={(e) => form.setData('description', e.target.value)}
                                className={inputClass}
                            />
                        </Field>

                        <FileUploadField
                            label="Certificate Image or PDF"
                            currentPath={editing?.certificate_file}
                            file={form.data.certificate_file}
                            removed={form.data.remove_certificate_file}
                            accept=".pdf,image/png,image/jpeg,image/webp"
                            onFileChange={(file) => {
                                form.setData('certificate_file', file);
                                if (file) form.setData('remove_certificate_file', false);
                            }}
                            onRemove={() => form.setData('remove_certificate_file', true)}
                            error={form.errors.certificate_file}
                        />

                        <div className="flex flex-wrap items-center justify-between gap-4 border-t border-[#303238] pt-4">
                            <ToggleSwitch
                                checked={form.data.is_visible}
                                onChange={(c) => form.setData('is_visible', c)}
                                label="Visible on public website"
                            />
                            <PrimaryButton type="submit" disabled={form.processing}>
                                <Plus className="h-4 w-4" />
                                {editing ? 'Update Certification' : 'Add Certification'}
                            </PrimaryButton>
                        </div>
                    </form>
                </Card>

                <Card title={`Certifications (${certifications.length})`}>
                    <div className="space-y-3">
                        {certifications.map((cert, idx) => (
                            <div
                                key={cert.id}
                                className="flex flex-wrap items-center justify-between gap-4 rounded-xl border border-[#303238] bg-[#101114] p-4"
                            >
                                <div>
                                    <h3 className="font-bold text-white">{cert.name}</h3>
                                    <p className="text-xs text-[var(--accent)]">
                                        {cert.issuing_organization}
                                        {cert.issue_date ? ` · Issued ${cert.issue_date}` : ''}
                                    </p>
                                </div>
                                <div className="flex items-center gap-2">
                                    <ReorderButtons
                                        index={idx}
                                        total={certifications.length}
                                        onMove={(dir) => moveRow(idx, dir)}
                                    />
                                    <button
                                        type="button"
                                        onClick={() => startEdit(cert)}
                                        className="rounded-lg border border-[#303238] p-1.5 text-[#B7BAC2] hover:text-white"
                                    >
                                        <Edit3 className="h-4 w-4" />
                                    </button>
                                    <button
                                        type="button"
                                        onClick={() => setDeleteTarget(cert)}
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
                title="Delete Certification"
                message={`Delete "${deleteTarget?.name}"?`}
                onConfirm={() => {
                    if (!deleteTarget) return;
                    router.delete(`/admin/certifications/${deleteTarget.id}`, {
                        preserveScroll: true,
                        onFinish: () => setDeleteTarget(null),
                    });
                }}
                onCancel={() => setDeleteTarget(null)}
            />
        </AdminLayout>
    );
}
