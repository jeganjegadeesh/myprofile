import React, { useState } from 'react';
import { Head, router, useForm, usePage } from '@inertiajs/react';
import { Copy, Edit3, ExternalLink, Plus, Shield, Trash2, UserCheck, X } from 'lucide-react';
import { AdminLayout } from '@/Layouts/AdminLayout';
import { ConfirmDialog } from '@/Components/Admin/ConfirmDialog';
import {
    Card,
    Field,
    PrimaryButton,
    ToggleSwitch,
    inputClass,
} from '@/Components/Admin/FormControls';
import type { ManagedUser, SharedPageProps } from '@/Types/portfolio';

interface UsersPageProps {
    users: ManagedUser[];
}

export default function UsersPage({ users }: UsersPageProps) {
    const { auth } = usePage<SharedPageProps>().props;
    const [editing, setEditing] = useState<ManagedUser | null>(null);
    const [deleteTarget, setDeleteTarget] = useState<ManagedUser | null>(null);
    const [copiedId, setCopiedId] = useState<number | null>(null);

    const form = useForm<{
        name: string;
        email: string;
        slug: string;
        password: string;
        role: 'admin' | 'user';
        is_active: boolean;
        is_primary: boolean;
    }>({
        name: '',
        email: '',
        slug: '',
        password: '',
        role: 'user',
        is_active: true,
        is_primary: false,
    });

    const slugify = (val: string) =>
        val
            .toLowerCase()
            .trim()
            .replace(/[^a-z0-9]+/g, '-')
            .replace(/^-+|-+$/g, '');

    const handleNameChange = (value: string) => {
        if (!editing && (!form.data.slug || form.data.slug === slugify(form.data.name))) {
            form.setData((prev) => ({ ...prev, name: value, slug: slugify(value) }));
        } else {
            form.setData('name', value);
        }
    };

    const startEdit = (user: ManagedUser) => {
        setEditing(user);
        form.setData({
            name: user.name,
            email: user.email,
            slug: user.slug,
            password: '',
            role: user.role,
            is_active: user.is_active,
            is_primary: user.is_primary,
        });
        window.scrollTo({ top: 0, behavior: 'smooth' });
    };

    const resetForm = () => {
        setEditing(null);
        form.reset();
    };

    const submit = (e: React.FormEvent) => {
        e.preventDefault();
        if (editing) {
            form.put(`/admin/users/${editing.id}`, {
                preserveScroll: true,
                onSuccess: resetForm,
            });
        } else {
            form.post('/admin/users', {
                preserveScroll: true,
                onSuccess: resetForm,
            });
        }
    };

    const copyUrl = async (user: ManagedUser) => {
        await navigator.clipboard.writeText(user.public_url);
        setCopiedId(user.id);
        setTimeout(() => setCopiedId(null), 2000);
    };

    return (
        <AdminLayout
            title="User Management"
            subtitle="Create portfolio user accounts, manage access, and set the primary homepage owner"
        >
            <Head title="User Management" />

            <div className="space-y-8">
                <Card
                    title={editing ? `Edit User: ${editing.name}` : 'Create New Portfolio User'}
                    description="New users can sign in at /admin/login, manage their own data, and pick their portfolio design."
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
                            <Field label="Full Name" error={form.errors.name} required>
                                <input
                                    type="text"
                                    required
                                    value={form.data.name}
                                    onChange={(e) => handleNameChange(e.target.value)}
                                    placeholder="John Doe"
                                    className={inputClass}
                                />
                            </Field>

                            <Field label="Login Email" error={form.errors.email} required>
                                <input
                                    type="email"
                                    required
                                    value={form.data.email}
                                    onChange={(e) => form.setData('email', e.target.value)}
                                    placeholder="john@example.com"
                                    className={inputClass}
                                />
                            </Field>

                            <Field
                                label="Portfolio URL Slug"
                                hint={`Public link: /${form.data.slug || 'username'}`}
                                error={form.errors.slug}
                                required
                            >
                                <input
                                    type="text"
                                    required
                                    value={form.data.slug}
                                    onChange={(e) => form.setData('slug', slugify(e.target.value))}
                                    placeholder="john-doe"
                                    className={`${inputClass} font-mono`}
                                />
                            </Field>

                            <Field
                                label={editing ? 'New Password (leave blank to keep current)' : 'Password'}
                                error={form.errors.password}
                                required={!editing}
                            >
                                <input
                                    type="password"
                                    required={!editing}
                                    value={form.data.password}
                                    onChange={(e) => form.setData('password', e.target.value)}
                                    placeholder="Minimum 8 characters"
                                    className={inputClass}
                                />
                            </Field>

                            <Field label="Role" error={form.errors.role} required>
                                <select
                                    value={form.data.role}
                                    onChange={(e) => form.setData('role', e.target.value as 'admin' | 'user')}
                                    className={inputClass}
                                >
                                    <option value="user">User (Manages own portfolio & design)</option>
                                    <option value="admin">Admin (Full platform + user management)</option>
                                </select>
                            </Field>
                        </div>

                        <div className="flex flex-wrap gap-6 pt-1">
                            <ToggleSwitch
                                checked={form.data.is_active}
                                onChange={(c) => form.setData('is_active', c)}
                                label="Account active (can sign in & public page live)"
                            />
                            <ToggleSwitch
                                checked={form.data.is_primary}
                                onChange={(c) => form.setData('is_primary', c)}
                                label="Set as Primary Homepage Portfolio (/)"
                            />
                        </div>

                        <div className="flex justify-end border-t border-[#303238] pt-4">
                            <PrimaryButton type="submit" disabled={form.processing}>
                                <Plus className="h-4 w-4" />
                                {editing ? 'Update User' : 'Create User'}
                            </PrimaryButton>
                        </div>
                    </form>
                </Card>

                <Card title={`Registered Accounts (${users.length})`}>
                    <div className="space-y-3">
                        {users.map((user) => (
                            <div
                                key={user.id}
                                className="flex flex-col gap-4 rounded-2xl border border-[#303238] bg-[#101114] p-4 sm:flex-row sm:items-center sm:justify-between"
                            >
                                <div>
                                    <div className="flex flex-wrap items-center gap-2">
                                        <span className="font-bold text-white">{user.name}</span>
                                        <span
                                            className={`inline-flex items-center gap-1 rounded-full px-2 py-0.5 text-[10px] font-bold uppercase ${
                                                user.role === 'admin'
                                                    ? 'bg-[var(--accent)] text-[var(--accent-fg)]'
                                                    : 'border border-[#303238] bg-[#191B20] text-[#B7BAC2]'
                                            }`}
                                        >
                                            {user.role === 'admin' ? (
                                                <Shield className="h-3 w-3" />
                                            ) : (
                                                <UserCheck className="h-3 w-3" />
                                            )}
                                            {user.role}
                                        </span>
                                        {user.is_primary && (
                                            <span className="rounded-full bg-emerald-500/15 px-2 py-0.5 text-[10px] font-semibold text-emerald-400">
                                                Primary (/)
                                            </span>
                                        )}
                                        {!user.is_active && (
                                            <span className="rounded-full bg-red-500/15 px-2 py-0.5 text-[10px] font-semibold text-red-400">
                                                Inactive
                                            </span>
                                        )}
                                    </div>
                                    <p className="mt-1 text-xs text-[#B7BAC2]">
                                        {user.email} · Slug: <span className="font-mono text-white">/{user.slug}</span> ·{' '}
                                        {user.projects_count} projects · Design:{' '}
                                        <span className="font-mono text-[var(--accent)]">{user.design_template}</span>
                                    </p>
                                </div>

                                <div className="flex flex-wrap items-center gap-2">
                                    <button
                                        type="button"
                                        onClick={() => copyUrl(user)}
                                        className="inline-flex items-center gap-1.5 rounded-lg border border-[#303238] bg-[#191B20] px-2.5 py-1.5 text-xs text-[#B7BAC2] hover:text-white"
                                    >
                                        <Copy className="h-3.5 w-3.5" />
                                        {copiedId === user.id ? 'Copied!' : 'Copy Link'}
                                    </button>
                                    <a
                                        href={user.public_url}
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        className="rounded-lg border border-[#303238] bg-[#191B20] p-1.5 text-[#B7BAC2] hover:text-[var(--accent)]"
                                        title="Open portfolio"
                                    >
                                        <ExternalLink className="h-4 w-4" />
                                    </a>
                                    <button
                                        type="button"
                                        onClick={() => startEdit(user)}
                                        className="rounded-lg border border-[#303238] bg-[#191B20] p-1.5 text-[#B7BAC2] hover:text-white"
                                    >
                                        <Edit3 className="h-4 w-4" />
                                    </button>
                                    {user.id !== auth.admin?.id && (
                                        <button
                                            type="button"
                                            onClick={() => setDeleteTarget(user)}
                                            className="rounded-lg border border-[#303238] bg-[#191B20] p-1.5 text-red-400 hover:border-red-500/60"
                                        >
                                            <Trash2 className="h-4 w-4" />
                                        </button>
                                    )}
                                </div>
                            </div>
                        ))}
                    </div>
                </Card>
            </div>

            <ConfirmDialog
                open={Boolean(deleteTarget)}
                title="Delete User Account"
                message={`Delete "${deleteTarget?.name}" and all of their portfolio data? This cannot be undone.`}
                onConfirm={() => {
                    if (!deleteTarget) return;
                    router.delete(`/admin/users/${deleteTarget.id}`, {
                        preserveScroll: true,
                        onFinish: () => setDeleteTarget(null),
                    });
                }}
                onCancel={() => setDeleteTarget(null)}
            />
        </AdminLayout>
    );
}
