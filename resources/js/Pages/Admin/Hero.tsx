import React from 'react';
import { Head, useForm } from '@inertiajs/react';
import { Save } from 'lucide-react';
import { AdminLayout } from '@/Layouts/AdminLayout';
import {
    Card,
    Field,
    ImageUploadField,
    PrimaryButton,
    ToggleSwitch,
    inputClass,
} from '@/Components/Admin/FormControls';
import type { HeroSectionData } from '@/Types/portfolio';

interface HeroPageProps {
    hero: HeroSectionData | null;
}

export default function HeroPage({ hero }: HeroPageProps) {
    const { data, setData, post, processing, errors } = useForm<{
        main_heading: string;
        highlighted_heading: string;
        subtitle: string;
        description: string;
        primary_btn_label: string;
        primary_btn_url: string;
        secondary_btn_label: string;
        secondary_btn_url: string;
        show_social_links: boolean;
        hero_image: File | null;
        remove_hero_image: boolean;
    }>({
        main_heading: hero?.main_heading || '',
        highlighted_heading: hero?.highlighted_heading || '',
        subtitle: hero?.subtitle || '',
        description: hero?.description || '',
        primary_btn_label: hero?.primary_btn_label || '',
        primary_btn_url: hero?.primary_btn_url || '#projects',
        secondary_btn_label: hero?.secondary_btn_label || '',
        secondary_btn_url: hero?.secondary_btn_url || '#contact',
        show_social_links: hero?.show_social_links ?? true,
        hero_image: null,
        remove_hero_image: false,
    });

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        post('/admin/hero', {
            forceFormData: true,
            preserveScroll: true,
        });
    };

    return (
        <AdminLayout
            title="Hero Section Management"
            subtitle="Customize your landing headline, CTAs, and hero artwork"
        >
            <Head title="Hero Section Management" />

            <form onSubmit={handleSubmit} className="space-y-6">
                <Card title="Hero Copy">
                    <div className="grid gap-5 sm:grid-cols-2">
                        <Field label="Main Heading" error={errors.main_heading} required>
                            <input
                                type="text"
                                required
                                value={data.main_heading}
                                onChange={(e) => setData('main_heading', e.target.value)}
                                className={inputClass}
                            />
                        </Field>

                        <Field label="Highlighted Heading (Accent)" error={errors.highlighted_heading}>
                            <input
                                type="text"
                                value={data.highlighted_heading}
                                onChange={(e) => setData('highlighted_heading', e.target.value)}
                                className={inputClass}
                            />
                        </Field>
                    </div>

                    <div className="mt-5">
                        <Field label="Subtitle" error={errors.subtitle}>
                            <input
                                type="text"
                                value={data.subtitle}
                                onChange={(e) => setData('subtitle', e.target.value)}
                                className={inputClass}
                            />
                        </Field>
                    </div>

                    <div className="mt-5">
                        <Field label="Description" error={errors.description}>
                            <textarea
                                rows={3}
                                value={data.description}
                                onChange={(e) => setData('description', e.target.value)}
                                className={inputClass}
                            />
                        </Field>
                    </div>
                </Card>

                <Card title="Call-to-Action Buttons & Artwork">
                    <div className="grid gap-5 sm:grid-cols-2">
                        <Field label="Primary Button Label" error={errors.primary_btn_label}>
                            <input
                                type="text"
                                value={data.primary_btn_label}
                                onChange={(e) => setData('primary_btn_label', e.target.value)}
                                className={inputClass}
                            />
                        </Field>
                        <Field label="Primary Button Destination" error={errors.primary_btn_url}>
                            <input
                                type="text"
                                value={data.primary_btn_url}
                                onChange={(e) => setData('primary_btn_url', e.target.value)}
                                className={inputClass}
                            />
                        </Field>
                        <Field label="Secondary Button Label" error={errors.secondary_btn_label}>
                            <input
                                type="text"
                                value={data.secondary_btn_label}
                                onChange={(e) => setData('secondary_btn_label', e.target.value)}
                                className={inputClass}
                            />
                        </Field>
                        <Field label="Secondary Button Destination" error={errors.secondary_btn_url}>
                            <input
                                type="text"
                                value={data.secondary_btn_url}
                                onChange={(e) => setData('secondary_btn_url', e.target.value)}
                                className={inputClass}
                            />
                        </Field>
                    </div>

                    <div className="mt-5">
                        <ToggleSwitch
                            checked={data.show_social_links}
                            onChange={(checked) => setData('show_social_links', checked)}
                            label="Display social links inside Hero section"
                        />
                    </div>

                    <div className="mt-5">
                        <ImageUploadField
                            label="Hero Image / Artwork (optional, falls back to Profile Image)"
                            currentPath={hero?.hero_image}
                            file={data.hero_image}
                            removed={data.remove_hero_image}
                            onFileChange={(file) => {
                                setData('hero_image', file);
                                if (file) setData('remove_hero_image', false);
                            }}
                            onRemove={() => setData('remove_hero_image', true)}
                            error={errors.hero_image}
                        />
                    </div>
                </Card>

                <div className="flex justify-end">
                    <PrimaryButton type="submit" disabled={processing}>
                        <Save className="h-4 w-4" />
                        {processing ? 'Saving...' : 'Save Hero Section'}
                    </PrimaryButton>
                </div>
            </form>
        </AdminLayout>
    );
}
