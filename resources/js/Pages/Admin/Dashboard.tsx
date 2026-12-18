import React from 'react';
import { Head, Link, useForm } from '@inertiajs/react';
import {
    Award,
    Briefcase,
    FolderKanban,
    GraduationCap,
    KeyRound,
    Mail,
    Share2,
    Wrench,
} from 'lucide-react';
import { AdminLayout } from '@/Layouts/AdminLayout';
import { Card, Field, PrimaryButton, inputClass } from '@/Components/Admin/FormControls';
import type { ContactMessage } from '@/Types/portfolio';

interface DashboardProps {
    stats: {
        total_projects: number;
        published_projects: number;
        draft_projects: number;
        total_skills: number;
        active_skills: number;
        total_experiences: number;
        visible_experiences: number;
        total_education: number;
        total_certifications: number;
        total_messages: number;
        unread_messages: number;
        total_social_links: number;
    };
    recentMessages: ContactMessage[];
}

export default function Dashboard({ stats, recentMessages }: DashboardProps) {
    const pwForm = useForm({
        current_password: '',
        password: '',
        password_confirmation: '',
    });

    const cards = [
        {
            label: 'Projects',
            value: stats.total_projects,
            sub: `${stats.published_projects} published · ${stats.draft_projects} drafts`,
            href: '/admin/projects',
            icon: FolderKanban,
        },
        {
            label: 'Skills',
            value: stats.total_skills,
            sub: `${stats.active_skills} active`,
            href: '/admin/skills',
            icon: Wrench,
        },
        {
            label: 'Experience',
            value: stats.total_experiences,
            sub: `${stats.visible_experiences} visible`,
            href: '/admin/experience',
            icon: Briefcase,
        },
        {
            label: 'Education',
            value: stats.total_education,
            sub: 'Academic records',
            href: '/admin/education',
            icon: GraduationCap,
        },
        {
            label: 'Certifications',
            value: stats.total_certifications,
            sub: 'Verified credentials',
            href: '/admin/certifications',
            icon: Award,
        },
        {
            label: 'Messages',
            value: stats.total_messages,
            sub: `${stats.unread_messages} unread`,
            href: '/admin/messages',
            icon: Mail,
        },
        {
            label: 'Social Links',
            value: stats.total_social_links,
            sub: 'Connected profiles',
            href: '/admin/social-links',
            icon: Share2,
        },
    ];

    const handlePasswordUpdate = (e: React.FormEvent) => {
        e.preventDefault();
        pwForm.post('/admin/password', {
            preserveScroll: true,
            onSuccess: () => pwForm.reset(),
        });
    };

    return (
        <AdminLayout title="Dashboard Overview" subtitle="Live summary of your portfolio content">
            <Head title="Admin Dashboard" />

            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
                {cards.map((card) => {
                    const Icon = card.icon;
                    return (
                        <Link
                            key={card.label}
                            href={card.href}
                            className="group rounded-2xl border border-[#303238] bg-[#191B20] p-5 transition hover:border-[var(--accent)]"
                        >
                            <div className="flex items-center justify-between">
                                <span className="text-xs font-semibold uppercase tracking-wider text-[#B7BAC2]">
                                    {card.label}
                                </span>
                                <span className="flex h-9 w-9 items-center justify-center rounded-xl border border-[#303238] bg-[#101114] text-[var(--accent)]">
                                    <Icon className="h-4 w-4" />
                                </span>
                            </div>
                            <p className="mt-3 text-3xl font-extrabold text-white">{card.value}</p>
                            <p className="mt-1 text-xs text-[#B7BAC2]">{card.sub}</p>
                        </Link>
                    );
                })}
            </div>

            <div className="mt-8 grid gap-6 lg:grid-cols-12">
                <div className="lg:col-span-7">
                    <Card
                        title="Recent Contact Messages"
                        description="Latest inquiries submitted from your public portfolio"
                        actions={
                            <Link
                                href="/admin/messages"
                                className="rounded-xl border border-[#303238] bg-[#101114] px-3 py-1.5 text-xs font-semibold text-white hover:border-[var(--accent)]"
                            >
                                View All
                            </Link>
                        }
                    >
                        {recentMessages.length === 0 ? (
                            <p className="text-sm text-[#B7BAC2]">No contact messages yet.</p>
                        ) : (
                            <div className="space-y-3">
                                {recentMessages.map((msg) => (
                                    <div
                                        key={msg.id}
                                        className="rounded-xl border border-[#303238] bg-[#101114] p-4"
                                    >
                                        <div className="flex items-center justify-between gap-2">
                                            <p className="font-semibold text-white">
                                                {msg.subject}
                                                {!msg.is_read && (
                                                    <span
                                                        className="ml-2 inline-block rounded-full px-2 py-0.5 text-[10px] font-bold"
                                                        style={{
                                                            backgroundColor: 'var(--accent)',
                                                            color: 'var(--accent-fg)',
                                                        }}
                                                    >
                                                        Unread
                                                    </span>
                                                )}
                                            </p>
                                            <span className="text-xs text-[#B7BAC2]">
                                                {new Date(msg.created_at).toLocaleDateString()}
                                            </span>
                                        </div>
                                        <p className="mt-1 text-xs text-[#B7BAC2]">
                                            {msg.name} · {msg.email}
                                        </p>
                                        <p className="mt-2 line-clamp-2 text-xs text-[#B7BAC2]/90">
                                            {msg.message}
                                        </p>
                                    </div>
                                ))}
                            </div>
                        )}
                    </Card>
                </div>

                <div className="lg:col-span-5">
                    <Card title="Admin Security" description="Update your administrator password">
                        <form onSubmit={handlePasswordUpdate} className="space-y-4">
                            <Field
                                label="Current Password"
                                error={pwForm.errors.current_password}
                                required
                            >
                                <input
                                    type="password"
                                    required
                                    value={pwForm.data.current_password}
                                    onChange={(e) => pwForm.setData('current_password', e.target.value)}
                                    className={inputClass}
                                />
                            </Field>

                            <Field label="New Password" error={pwForm.errors.password} required>
                                <input
                                    type="password"
                                    required
                                    value={pwForm.data.password}
                                    onChange={(e) => pwForm.setData('password', e.target.value)}
                                    className={inputClass}
                                />
                            </Field>

                            <Field
                                label="Confirm New Password"
                                error={pwForm.errors.password_confirmation}
                                required
                            >
                                <input
                                    type="password"
                                    required
                                    value={pwForm.data.password_confirmation}
                                    onChange={(e) =>
                                        pwForm.setData('password_confirmation', e.target.value)
                                    }
                                    className={inputClass}
                                />
                            </Field>

                            <PrimaryButton type="submit" disabled={pwForm.processing}>
                                <KeyRound className="h-4 w-4" />
                                {pwForm.processing ? 'Updating...' : 'Update Password'}
                            </PrimaryButton>
                        </form>
                    </Card>
                </div>
            </div>
        </AdminLayout>
    );
}
