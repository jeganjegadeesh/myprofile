import React, { useState } from 'react';
import { Head, useForm } from '@inertiajs/react';
import { Check, GripVertical, Layout, Save } from 'lucide-react';
import { AdminLayout } from '@/Layouts/AdminLayout';
import {
    Card,
    Field,
    ImageUploadField,
    PrimaryButton,
    ReorderButtons,
    ToggleSwitch,
    inputClass,
} from '@/Components/Admin/FormControls';
import { moveItem, reorderByIndex } from '@/Utils/reorder';
import type { DesignOption, SectionConfigItem, WebsiteSetting } from '@/Types/portfolio';

interface SettingsPageProps {
    settings: WebsiteSetting;
    availableDesigns: DesignOption[];
    publicUrl: string;
}

export default function SettingsPage({ settings, availableDesigns, publicUrl }: SettingsPageProps) {
    const [dragIndex, setDragIndex] = useState<number | null>(null);

    const form = useForm<{
        website_title: string;
        website_description: string;
        theme_accent_color: string;
        design_template: string;
        seo_title: string;
        seo_description: string;
        contact_heading: string;
        contact_description: string;
        contact_email: string;
        footer_text: string;
        copyright_text: string;
        qr_destination_url: string;
        section_config: SectionConfigItem[];
        logo: File | null;
        remove_logo: boolean;
        favicon: File | null;
        remove_favicon: boolean;
        og_image: File | null;
        remove_og_image: boolean;
    }>({
        website_title: settings.website_title || '',
        website_description: settings.website_description || '',
        theme_accent_color: settings.theme_accent_color || '#C5F467',
        design_template: settings.design_template || 'design_a',
        seo_title: settings.seo_title || '',
        seo_description: settings.seo_description || '',
        contact_heading: settings.contact_heading || '',
        contact_description: settings.contact_description || '',
        contact_email: settings.contact_email || '',
        footer_text: settings.footer_text || '',
        copyright_text: settings.copyright_text || '',
        qr_destination_url: settings.qr_destination_url || '',
        section_config: settings.section_config || [],
        logo: null,
        remove_logo: false,
        favicon: null,
        remove_favicon: false,
        og_image: null,
        remove_og_image: false,
    });

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        form.post('/admin/settings', {
            forceFormData: true,
            preserveScroll: true,
        });
    };

    const updateSectionItem = (index: number, patch: Partial<SectionConfigItem>) => {
        const next = form.data.section_config.map((item, idx) =>
            idx === index ? { ...item, ...patch } : item
        );
        form.setData('section_config', next);
    };

    return (
        <AdminLayout
            title="Website Settings"
            subtitle="Branding, SEO metadata, accent color, section ordering, and QR target URL"
        >
            <Head title="Website Settings" />

            <form onSubmit={handleSubmit} className="space-y-8">
                <Card
                    title="Portfolio Design Template"
                    description={`Select how your data is displayed at ${publicUrl}`}
                >
                    <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                        {availableDesigns.map((design) => {
                            const selected = form.data.design_template === design.key;
                            return (
                                <button
                                    key={design.key}
                                    type="button"
                                    onClick={() => form.setData('design_template', design.key)}
                                    className={`flex flex-col items-start rounded-2xl border p-4 text-left transition ${
                                        selected
                                            ? 'border-[var(--accent)] bg-[#101114]'
                                            : 'border-[#303238] bg-[#101114] hover:border-[#B7BAC2]/60'
                                    }`}
                                >
                                    <div className="flex w-full items-center justify-between gap-2">
                                        <span className="inline-flex items-center gap-2 text-sm font-bold text-white">
                                            <Layout className="h-4 w-4 text-[var(--accent)]" />
                                            {design.name}
                                        </span>
                                        {selected && (
                                            <span
                                                className="inline-flex items-center gap-1 rounded-full px-2 py-0.5 text-[10px] font-bold"
                                                style={{
                                                    backgroundColor: 'var(--accent)',
                                                    color: 'var(--accent-fg)',
                                                }}
                                            >
                                                <Check className="h-3 w-3" />
                                                Selected
                                            </span>
                                        )}
                                    </div>
                                    <p className="mt-2 text-xs leading-relaxed text-[#B7BAC2]">
                                        {design.description}
                                    </p>
                                </button>
                            );
                        })}
                    </div>
                    {form.errors.design_template && (
                        <p className="mt-2 text-xs text-red-400">{form.errors.design_template}</p>
                    )}
                </Card>

                <Card title="Brand & Appearance">
                    <div className="grid gap-5 sm:grid-cols-2">
                        <Field label="Website Title" error={form.errors.website_title} required>
                            <input
                                type="text"
                                required
                                value={form.data.website_title}
                                onChange={(e) => form.setData('website_title', e.target.value)}
                                className={inputClass}
                            />
                        </Field>

                        <Field label="Theme Accent Color" error={form.errors.theme_accent_color} required>
                            <div className="flex items-center gap-3">
                                <input
                                    type="color"
                                    value={form.data.theme_accent_color}
                                    onChange={(e) => form.setData('theme_accent_color', e.target.value)}
                                    className="h-10 w-14 cursor-pointer rounded-xl border border-[#303238] bg-[#101114] p-1"
                                />
                                <input
                                    type="text"
                                    required
                                    value={form.data.theme_accent_color}
                                    onChange={(e) => form.setData('theme_accent_color', e.target.value)}
                                    className={`${inputClass} font-mono`}
                                />
                            </div>
                        </Field>
                    </div>

                    <div className="mt-5">
                        <Field label="Website Description" error={form.errors.website_description}>
                            <textarea
                                rows={2}
                                value={form.data.website_description}
                                onChange={(e) => form.setData('website_description', e.target.value)}
                                className={inputClass}
                            />
                        </Field>
                    </div>

                    <div className="mt-5 grid gap-5 md:grid-cols-2">
                        <ImageUploadField
                            label="Logo"
                            currentPath={settings.logo}
                            file={form.data.logo}
                            removed={form.data.remove_logo}
                            onFileChange={(file) => {
                                form.setData('logo', file);
                                if (file) form.setData('remove_logo', false);
                            }}
                            onRemove={() => form.setData('remove_logo', true)}
                            error={form.errors.logo}
                        />

                        <ImageUploadField
                            label="Favicon"
                            currentPath={settings.favicon}
                            file={form.data.favicon}
                            removed={form.data.remove_favicon}
                            accept="image/png,image/x-icon,image/svg+xml,image/jpeg,image/webp"
                            onFileChange={(file) => {
                                form.setData('favicon', file);
                                if (file) form.setData('remove_favicon', false);
                            }}
                            onRemove={() => form.setData('remove_favicon', true)}
                            error={form.errors.favicon}
                        />
                    </div>
                </Card>

                <Card title="SEO & Social Sharing">
                    <div className="grid gap-5">
                        <Field label="SEO Title" error={form.errors.seo_title}>
                            <input
                                type="text"
                                value={form.data.seo_title}
                                onChange={(e) => form.setData('seo_title', e.target.value)}
                                className={inputClass}
                            />
                        </Field>

                        <Field label="SEO Meta Description" error={form.errors.seo_description}>
                            <textarea
                                rows={2}
                                value={form.data.seo_description}
                                onChange={(e) => form.setData('seo_description', e.target.value)}
                                className={inputClass}
                            />
                        </Field>

                        <ImageUploadField
                            label="Open Graph Image (1200x630 recommended)"
                            currentPath={settings.og_image}
                            file={form.data.og_image}
                            removed={form.data.remove_og_image}
                            onFileChange={(file) => {
                                form.setData('og_image', file);
                                if (file) form.setData('remove_og_image', false);
                            }}
                            onRemove={() => form.setData('remove_og_image', true)}
                            error={form.errors.og_image}
                        />
                    </div>
                </Card>

                <Card title="Contact Section, Footer & QR Code">
                    <div className="grid gap-5 sm:grid-cols-2">
                        <Field label="Contact Section Heading" error={form.errors.contact_heading}>
                            <input
                                type="text"
                                value={form.data.contact_heading}
                                onChange={(e) => form.setData('contact_heading', e.target.value)}
                                className={inputClass}
                            />
                        </Field>

                        <Field
                            label="Contact Notification Email"
                            hint="Receives contact form notifications (defaults to Profile email if empty)"
                            error={form.errors.contact_email}
                        >
                            <input
                                type="email"
                                value={form.data.contact_email}
                                onChange={(e) => form.setData('contact_email', e.target.value)}
                                className={inputClass}
                            />
                        </Field>
                    </div>

                    <div className="mt-5">
                        <Field label="Contact Section Description" error={form.errors.contact_description}>
                            <textarea
                                rows={2}
                                value={form.data.contact_description}
                                onChange={(e) => form.setData('contact_description', e.target.value)}
                                className={inputClass}
                            />
                        </Field>
                    </div>

                    <div className="mt-5 grid gap-5 sm:grid-cols-2">
                        <Field label="Footer Text" error={form.errors.footer_text}>
                            <input
                                type="text"
                                value={form.data.footer_text}
                                onChange={(e) => form.setData('footer_text', e.target.value)}
                                className={inputClass}
                            />
                        </Field>

                        <Field label="Copyright Text" error={form.errors.copyright_text}>
                            <input
                                type="text"
                                value={form.data.copyright_text}
                                onChange={(e) => form.setData('copyright_text', e.target.value)}
                                className={inputClass}
                            />
                        </Field>
                    </div>

                    <div className="mt-5">
                        <Field label="QR Code Destination URL" error={form.errors.qr_destination_url}>
                            <input
                                type="url"
                                value={form.data.qr_destination_url}
                                onChange={(e) => form.setData('qr_destination_url', e.target.value)}
                                placeholder="https://jeganjegadeesh.in"
                                className={inputClass}
                            />
                        </Field>
                    </div>
                </Card>

                <Card
                    title="Section Ordering & Visibility"
                    description="Drag rows or use arrows to reorder public sections and toggle visibility"
                >
                    <div className="space-y-2.5">
                        {form.data.section_config.map((section, idx) => (
                            <div
                                key={section.key}
                                draggable
                                onDragStart={() => setDragIndex(idx)}
                                onDragOver={(e) => e.preventDefault()}
                                onDrop={() => {
                                    if (dragIndex !== null) {
                                        form.setData(
                                            'section_config',
                                            reorderByIndex(form.data.section_config, dragIndex, idx)
                                        );
                                        setDragIndex(null);
                                    }
                                }}
                                className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-[#303238] bg-[#101114] px-4 py-3"
                            >
                                <div className="flex items-center gap-3">
                                    <GripVertical className="h-4 w-4 cursor-grab text-[#B7BAC2]" />
                                    <span className="font-mono text-xs text-[var(--accent)]">
                                        #{section.key}
                                    </span>
                                    <input
                                        type="text"
                                        value={section.label}
                                        onChange={(e) =>
                                            updateSectionItem(idx, { label: e.target.value })
                                        }
                                        className="rounded-lg border border-[#303238] bg-[#191B20] px-2.5 py-1 text-xs font-medium text-white focus:border-[var(--accent)] focus:outline-none"
                                    />
                                </div>

                                <div className="flex items-center gap-4">
                                    <ToggleSwitch
                                        checked={section.visible}
                                        onChange={(visible) => updateSectionItem(idx, { visible })}
                                        label={section.visible ? 'Visible' : 'Hidden'}
                                    />
                                    <ReorderButtons
                                        index={idx}
                                        total={form.data.section_config.length}
                                        onMove={(dir) =>
                                            form.setData(
                                                'section_config',
                                                moveItem(form.data.section_config, idx, dir)
                                            )
                                        }
                                    />
                                </div>
                            </div>
                        ))}
                    </div>
                </Card>

                <div className="flex justify-end">
                    <PrimaryButton type="submit" disabled={form.processing}>
                        <Save className="h-4 w-4" />
                        {form.processing ? 'Saving...' : 'Save Website Settings'}
                    </PrimaryButton>
                </div>
            </form>
        </AdminLayout>
    );
}
