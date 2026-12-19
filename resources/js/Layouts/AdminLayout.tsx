import React, { useEffect, useState } from 'react';
import { Link, router, usePage } from '@inertiajs/react';
import {
    Award,
    Briefcase,
    CheckCircle2,
    ExternalLink,
    FolderKanban,
    GraduationCap,
    Info,
    LayoutDashboard,
    LogOut,
    Mail,
    Menu,
    QrCode,
    Settings,
    Share2,
    Sparkles,
    User,
    Users,
    Wrench,
    X,
    AlertCircle,
} from 'lucide-react';
import type { SharedPageProps } from '@/Types/portfolio';

interface AdminLayoutProps {
    title: string;
    subtitle?: string;
    children: React.ReactNode;
}

const NAV_ITEMS = [
    { label: 'Dashboard', href: '/admin', icon: LayoutDashboard, exact: true },
    { label: 'Users', href: '/admin/users', icon: Users, adminOnly: true },
    { label: 'Profile', href: '/admin/profile', icon: User },
    { label: 'Hero Section', href: '/admin/hero', icon: Sparkles },
    { label: 'About', href: '/admin/about', icon: Info },
    { label: 'Skills', href: '/admin/skills', icon: Wrench },
    { label: 'Projects', href: '/admin/projects', icon: FolderKanban },
    { label: 'Experience', href: '/admin/experience', icon: Briefcase },
    { label: 'Education', href: '/admin/education', icon: GraduationCap },
    { label: 'Certifications', href: '/admin/certifications', icon: Award },
    { label: 'Social Links', href: '/admin/social-links', icon: Share2 },
    { label: 'Messages', href: '/admin/messages', icon: Mail },
    { label: 'Settings', href: '/admin/settings', icon: Settings },
    { label: 'QR Code', href: '/admin/qr-code', icon: QrCode },
];

export const AdminLayout: React.FC<AdminLayoutProps> = ({ title, subtitle, children }) => {
    const { url, props } = usePage<SharedPageProps>();
    const { auth, flash, seo } = props;
    const [sidebarOpen, setSidebarOpen] = useState(false);
    const [toast, setToast] = useState<{ type: 'success' | 'error'; message: string } | null>(null);

    useEffect(() => {
        if (flash?.success) {
            setToast({ type: 'success', message: flash.success });
        } else if (flash?.error) {
            setToast({ type: 'error', message: flash.error });
        }
    }, [flash?.success, flash?.error]);

    useEffect(() => {
        if (!toast) return;
        const t = setTimeout(() => setToast(null), 4000);
        return () => clearTimeout(t);
    }, [toast]);

    const currentPath = url.split('?')[0];
    const isActive = (href: string, exact?: boolean) =>
        exact ? currentPath === href : currentPath.startsWith(href);

    const handleLogout = () => {
        router.post('/admin/logout');
    };

    return (
        <div
            className="min-h-screen bg-[#101114] text-white"
            style={
                {
                    '--accent': seo?.accent_color || '#C5F467',
                    '--accent-fg': seo?.accent_fg || '#101114',
                } as React.CSSProperties
            }
        >
            {/* Mobile overlay */}
            {sidebarOpen && (
                <div
                    className="fixed inset-0 z-40 bg-black/70 lg:hidden"
                    onClick={() => setSidebarOpen(false)}
                />
            )}

            {/* Sidebar */}
            <aside
                className={`fixed inset-y-0 left-0 z-50 flex w-64 flex-col border-r border-[#303238] bg-[#191B20] transition-transform duration-200 lg:translate-x-0 ${
                    sidebarOpen ? 'translate-x-0' : '-translate-x-full'
                }`}
            >
                <div className="flex items-center justify-between border-b border-[#303238] px-5 py-4">
                    <Link href="/admin" className="flex items-center gap-2.5">
                        <span
                            className="flex h-8 w-8 items-center justify-center rounded-lg font-mono text-sm font-bold"
                            style={{ backgroundColor: 'var(--accent)', color: 'var(--accent-fg)' }}
                        >
                            CMS
                        </span>
                        <div>
                            <p className="text-sm font-bold text-white">Portfolio Admin</p>
                            <p className="text-[11px] text-[#B7BAC2]">Control Center</p>
                        </div>
                    </Link>

                    <button
                        type="button"
                        aria-label="Close sidebar"
                        onClick={() => setSidebarOpen(false)}
                        className="rounded-lg p-1.5 text-[#B7BAC2] hover:text-white lg:hidden"
                    >
                        <X className="h-5 w-5" />
                    </button>
                </div>

                <nav aria-label="Admin Navigation" className="flex-1 space-y-1 overflow-y-auto px-3 py-4">
                    {NAV_ITEMS.filter((item) => !item.adminOnly || auth.admin?.is_admin).map((item) => {
                        const Icon = item.icon;
                        const active = isActive(item.href, item.exact);
                        return (
                            <Link
                                key={item.href}
                                href={item.href}
                                onClick={() => setSidebarOpen(false)}
                                className={`flex items-center gap-3 rounded-xl px-3.5 py-2.5 text-sm font-medium transition ${
                                    active
                                        ? 'font-semibold'
                                        : 'text-[#B7BAC2] hover:bg-[#101114] hover:text-white'
                                }`}
                                style={
                                    active
                                        ? { backgroundColor: 'var(--accent)', color: 'var(--accent-fg)' }
                                        : undefined
                                }
                            >
                                <Icon className="h-4 w-4 shrink-0" />
                                <span>{item.label}</span>
                            </Link>
                        );
                    })}
                </nav>

                <div className="border-t border-[#303238] p-4">
                    <div className="mb-3 rounded-xl border border-[#303238] bg-[#101114] px-3 py-2.5">
                        <div className="flex items-center justify-between gap-2">
                            <p className="truncate text-xs font-semibold text-white">{auth.admin?.name}</p>
                            <span
                                className="rounded px-1.5 py-0.5 text-[10px] font-bold uppercase"
                                style={{ backgroundColor: 'var(--accent)', color: 'var(--accent-fg)' }}
                            >
                                {auth.admin?.role || 'user'}
                            </span>
                        </div>
                        <p className="mt-0.5 truncate text-[11px] text-[#B7BAC2]">{auth.admin?.email}</p>
                    </div>
                    <button
                        type="button"
                        onClick={handleLogout}
                        className="flex w-full items-center justify-center gap-2 rounded-xl border border-[#303238] bg-[#101114] px-3 py-2 text-xs font-semibold text-[#B7BAC2] transition hover:border-red-500/60 hover:text-red-400"
                    >
                        <LogOut className="h-3.5 w-3.5" />
                        Sign Out
                    </button>
                </div>
            </aside>

            {/* Main area */}
            <div className="lg:pl-64">
                <header className="sticky top-0 z-30 flex items-center justify-between border-b border-[#303238] bg-[#101114]/90 px-4 py-3.5 backdrop-blur-md sm:px-6 lg:px-8">
                    <div className="flex items-center gap-3">
                        <button
                            type="button"
                            aria-label="Open sidebar"
                            onClick={() => setSidebarOpen(true)}
                            className="rounded-lg border border-[#303238] bg-[#191B20] p-2 text-white lg:hidden"
                        >
                            <Menu className="h-5 w-5" />
                        </button>
                        <div>
                            <h1 className="text-lg font-bold text-white sm:text-xl">{title}</h1>
                            {subtitle && <p className="text-xs text-[#B7BAC2]">{subtitle}</p>}
                        </div>
                    </div>

                    <a
                        href={auth.admin?.is_primary || !auth.admin?.slug ? '/' : `/${auth.admin.slug}`}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 rounded-xl border border-[#303238] bg-[#191B20] px-3.5 py-2 text-xs font-semibold text-white transition hover:border-[var(--accent)] hover:text-[var(--accent)]"
                    >
                        <span>View My Portfolio</span>
                        <ExternalLink className="h-3.5 w-3.5" />
                    </a>
                </header>

                <main className="mx-auto max-w-6xl px-4 py-6 sm:px-6 lg:px-8">
                    {toast && (
                        <div
                            role="status"
                            className={`mb-6 flex items-center justify-between gap-3 rounded-2xl border p-4 text-sm ${
                                toast.type === 'success'
                                    ? 'border-[var(--accent)]/40 bg-[var(--accent)]/10 text-[var(--accent)]'
                                    : 'border-red-500/40 bg-red-500/10 text-red-400'
                            }`}
                        >
                            <div className="flex items-center gap-2.5">
                                {toast.type === 'success' ? (
                                    <CheckCircle2 className="h-5 w-5 shrink-0" />
                                ) : (
                                    <AlertCircle className="h-5 w-5 shrink-0" />
                                )}
                                <span>{toast.message}</span>
                            </div>
                            <button
                                type="button"
                                aria-label="Dismiss notification"
                                onClick={() => setToast(null)}
                                className="opacity-70 hover:opacity-100"
                            >
                                <X className="h-4 w-4" />
                            </button>
                        </div>
                    )}

                    {children}
                </main>
            </div>
        </div>
    );
};
