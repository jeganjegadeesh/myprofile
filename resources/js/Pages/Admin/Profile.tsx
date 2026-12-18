import React from 'react';
import { Head, useForm } from '@inertiajs/react';
import { Save } from 'lucide-react';
import { AdminLayout } from '@/Layouts/AdminLayout';
import {
    Card,
    Field,
    FileUploadField,
    ImageUploadField,
    PrimaryButton,
    ToggleSwitch,
    inputClass,
} from '@/Components/Admin/FormControls';
import type { Profile } from '@/Types/portfolio';

interface ProfilePageProps {
    profile: Profile | null;
}

export default function ProfilePage({ profile }: ProfilePageProps) {
    const { data, setData, post, processing, errors } = useForm<{
        display_name: string;
        professional_title: string;
        short_description: string;
        professional_email: string;
        phone_number: string;
        location: string;
        availability_status: string;
        is_available: boolean;
        profile_image: File | null;
        remove_profile_image: boolean;
        resume_pdf: File | null;
        remove_resume_pdf: boolean;
    }>({
        display_name: profile?.display_name || '',
        professional_title: profile?.professional_title || '',
        short_description: profile?.short_description || '',
        professional_email: profile?.professional_email || '',
        phone_number: profile?.phone_number || '',
        location: profile?.location || '',
        availability_status: profile?.availability_status || '',
        is_available: profile?.is_available ?? true,
        profile_image: null,
        remove_profile_image: false,
        resume_pdf: null,
        remove_resume_pdf: false,
    });

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        post('/admin/profile', {
            forceFormData: true,
            preserveScroll: true,
        });
    };

    return (
        <AdminLayout
            title="Profile Management"
            subtitle="Owner identity, contact details, portrait, and resume PDF"
        >
            <Head title="Profile Management" />

            <form onSubmit={handleSubmit} className="space-y-6">
                <Card title="Personal & Professional Info">
                    <div className="grid gap-5 sm:grid-cols-2">
                        <Field label="Display Name" error={errors.display_name} required>
                            <input
                                type="text"
                                required
                                value={data.display_name}
                                onChange={(e) => setData('display_name', e.target.value)}
                                className={inputClass}
                            />
                        </Field>

                        <Field label="Professional Title" error={errors.professional_title} required>
                            <input
                                type="text"
                                required
                                value={data.professional_title}
                                onChange={(e) => setData('professional_title', e.target.value)}
                                className={inputClass}
                            />
                        </Field>

                        <Field
                            label="Professional Email"
                            hint="Primary contact email across portfolio"
                            error={errors.professional_email}
                            required
                        >
                            <input
                                type="email"
                                required
                                value={data.professional_email}
                                onChange={(e) => setData('professional_email', e.target.value)}
                                className={inputClass}
                            />
                        </Field>

                        <Field label="Phone Number" error={errors.phone_number}>
                            <input
                                type="text"
                                value={data.phone_number}
                                onChange={(e) => setData('phone_number', e.target.value)}
                                className={inputClass}
                            />
                        </Field>

                        <Field label="Location" error={errors.location}>
                            <input
                                type="text"
                                value={data.location}
                                onChange={(e) => setData('location', e.target.value)}
                                className={inputClass}
                            />
                        </Field>

                        <Field label="Availability Status" error={errors.availability_status}>
                            <input
                                type="text"
                                value={data.availability_status}
                                onChange={(e) => setData('availability_status', e.target.value)}
                                placeholder="e.g. Available for new opportunities"
                                className={inputClass}
                            />
                        </Field>
                    </div>

                    <div className="mt-5">
                        <ToggleSwitch
                            checked={data.is_available}
                            onChange={(checked) => setData('is_available', checked)}
                            label="Show active green/accent availability indicator"
                        />
                    </div>

                    <div className="mt-5">
                        <Field label="Short Description" error={errors.short_description}>
                            <textarea
                                rows={3}
                                value={data.short_description}
                                onChange={(e) => setData('short_description', e.target.value)}
                                className={inputClass}
                            />
                        </Field>
                    </div>
                </Card>

                <Card title="Media & Resume">
                    <div className="grid gap-6 md:grid-cols-2">
                        <ImageUploadField
                            label="Profile Image"
                            currentPath={profile?.profile_image}
                            file={data.profile_image}
                            removed={data.remove_profile_image}
                            onFileChange={(file) => {
                                setData('profile_image', file);
                                if (file) setData('remove_profile_image', false);
                            }}
                            onRemove={() => setData('remove_profile_image', true)}
                            error={errors.profile_image}
                        />

                        <FileUploadField
                            label="Resume PDF"
                            currentPath={profile?.resume_pdf}
                            file={data.resume_pdf}
                            removed={data.remove_resume_pdf}
                            accept=".pdf,application/pdf"
                            onFileChange={(file) => {
                                setData('resume_pdf', file);
                                if (file) setData('remove_resume_pdf', false);
                            }}
                            onRemove={() => setData('remove_resume_pdf', true)}
                            error={errors.resume_pdf}
                        />
                    </div>
                </Card>

                <div className="flex justify-end">
                    <PrimaryButton type="submit" disabled={processing}>
                        <Save className="h-4 w-4" />
                        {processing ? 'Saving...' : 'Save Profile'}
                    </PrimaryButton>
                </div>
            </form>
        </AdminLayout>
    );
}
