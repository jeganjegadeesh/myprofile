import React from 'react';
import { Head, Link } from '@inertiajs/react';
import { Printer, Settings } from 'lucide-react';
import { AdminLayout } from '@/Layouts/AdminLayout';
import { Card } from '@/Components/Admin/FormControls';
import { QrCodeCard } from '@/Components/QrCodeCard';
import type { Profile, WebsiteSetting } from '@/Types/portfolio';

interface QrCodePageProps {
    settings: WebsiteSetting;
    profile: Profile | null;
}

export default function QrCodePage({ settings, profile }: QrCodePageProps) {
    return (
        <AdminLayout
            title="QR Code Management"
            subtitle="High-resolution printable QR code generated from your configured URL"
        >
            <Head title="QR Code Management" />

            <div className="grid gap-6 lg:grid-cols-12">
                <div className="lg:col-span-5">
                    <Card title="Live Footer QR Code">
                        <div className="flex justify-center py-4">
                            <QrCodeCard
                                url={settings.qr_destination_url}
                                label={profile?.display_name || settings.website_title}
                            />
                        </div>
                    </Card>
                </div>

                <div className="lg:col-span-7">
                    <Card title="Configuration & Usage">
                        <div className="space-y-4 text-sm text-[#B7BAC2]">
                            <div className="rounded-xl border border-[#303238] bg-[#101114] p-4">
                                <p className="text-xs font-semibold uppercase tracking-wider text-[#B7BAC2]">
                                    Configured Destination URL
                                </p>
                                <p className="mt-1 break-all font-mono text-sm text-[var(--accent)]">
                                    {settings.qr_destination_url}
                                </p>
                            </div>

                            <p className="leading-relaxed">
                                Your QR code automatically displays in the public portfolio footer and stays valid across all content updates as long as your domain stays the same.
                            </p>

                            <div className="flex flex-wrap gap-3 pt-2">
                                <Link
                                    href="/admin/settings"
                                    className="inline-flex items-center gap-2 rounded-xl border border-[#303238] bg-[#101114] px-4 py-2.5 text-xs font-semibold text-white transition hover:border-[var(--accent)]"
                                >
                                    <Settings className="h-4 w-4 text-[var(--accent)]" />
                                    Change Destination URL
                                </Link>

                                <button
                                    type="button"
                                    onClick={() => window.print()}
                                    className="no-print inline-flex items-center gap-2 rounded-xl px-4 py-2.5 text-xs font-semibold"
                                    style={{ backgroundColor: 'var(--accent)', color: 'var(--accent-fg)' }}
                                >
                                    <Printer className="h-4 w-4" />
                                    Print QR Card
                                </button>
                            </div>
                        </div>
                    </Card>
                </div>
            </div>
        </AdminLayout>
    );
}
