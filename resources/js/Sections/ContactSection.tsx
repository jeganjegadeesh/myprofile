import React from 'react';
import { useForm, usePage } from '@inertiajs/react';
import { motion } from 'framer-motion';
import { CheckCircle2, Mail, MapPin, Phone, Send } from 'lucide-react';
import { DynamicIcon } from '@/Components/DynamicIcon';
import type { Profile, SharedPageProps, SocialLink, WebsiteSetting } from '@/Types/portfolio';

interface ContactSectionProps {
    settings: WebsiteSetting;
    profile: Profile | null;
    socialLinks: SocialLink[];
    contactAction?: string;
}

export const ContactSection: React.FC<ContactSectionProps> = ({
    settings,
    profile,
    socialLinks,
    contactAction = '/contact',
}) => {
    const { flash } = usePage<SharedPageProps>().props;
    const { data, setData, post, processing, errors, reset, wasSuccessful } = useForm({
        name: '',
        email: '',
        subject: '',
        message: '',
        website: '', // honeypot
    });

    const contactEmail = settings.contact_email || profile?.professional_email;

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        post(contactAction, {
            preserveScroll: true,
            onSuccess: () => reset(),
        });
    };

    return (
        <section id="contact" className="py-20 sm:py-24">
            <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
                <div className="grid gap-12 lg:grid-cols-12">
                    <motion.div
                        initial={{ opacity: 0, y: 16 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true, amount: 0.15 }}
                        className="lg:col-span-5"
                    >
                        <p className="font-mono text-xs font-medium uppercase tracking-widest text-[var(--accent)]">
                            Get In Touch
                        </p>
                        <h2 className="mt-2 text-3xl font-bold tracking-tight text-white sm:text-4xl">
                            {settings.contact_heading || "Let's Connect"}
                        </h2>
                        {settings.contact_description && (
                            <p className="mt-4 text-base leading-relaxed text-[#B7BAC2]">
                                {settings.contact_description}
                            </p>
                        )}

                        <div className="mt-8 space-y-4">
                            {contactEmail && (
                                <a
                                    href={`mailto:${contactEmail}`}
                                    className="flex items-center gap-3.5 rounded-2xl border border-[#303238] bg-[#191B20] p-4 transition hover:border-[var(--accent)]"
                                >
                                    <span className="flex h-10 w-10 items-center justify-center rounded-xl border border-[#303238] bg-[#101114] text-[var(--accent)]">
                                        <Mail className="h-5 w-5" />
                                    </span>
                                    <div>
                                        <p className="text-xs text-[#B7BAC2]">Email</p>
                                        <p className="text-sm font-medium text-white">{contactEmail}</p>
                                    </div>
                                </a>
                            )}

                            {profile?.phone_number && (
                                <a
                                    href={`tel:${profile.phone_number}`}
                                    className="flex items-center gap-3.5 rounded-2xl border border-[#303238] bg-[#191B20] p-4 transition hover:border-[var(--accent)]"
                                >
                                    <span className="flex h-10 w-10 items-center justify-center rounded-xl border border-[#303238] bg-[#101114] text-[var(--accent)]">
                                        <Phone className="h-5 w-5" />
                                    </span>
                                    <div>
                                        <p className="text-xs text-[#B7BAC2]">Phone</p>
                                        <p className="text-sm font-medium text-white">{profile.phone_number}</p>
                                    </div>
                                </a>
                            )}

                            {profile?.location && (
                                <div className="flex items-center gap-3.5 rounded-2xl border border-[#303238] bg-[#191B20] p-4">
                                    <span className="flex h-10 w-10 items-center justify-center rounded-xl border border-[#303238] bg-[#101114] text-[var(--accent)]">
                                        <MapPin className="h-5 w-5" />
                                    </span>
                                    <div>
                                        <p className="text-xs text-[#B7BAC2]">Location</p>
                                        <p className="text-sm font-medium text-white">{profile.location}</p>
                                    </div>
                                </div>
                            )}
                        </div>

                        {socialLinks.length > 0 && (
                            <div className="mt-8">
                                <p className="mb-3 text-xs font-semibold uppercase tracking-wider text-[#B7BAC2]">
                                    Social Profiles
                                </p>
                                <div className="flex flex-wrap gap-2.5">
                                    {socialLinks.map((link) => (
                                        <a
                                            key={link.id}
                                            href={link.url}
                                            target="_blank"
                                            rel="noopener noreferrer"
                                            className="inline-flex items-center gap-2 rounded-xl border border-[#303238] bg-[#191B20] px-3.5 py-2 text-xs font-medium text-[#B7BAC2] transition hover:border-[var(--accent)] hover:text-[var(--accent)]"
                                        >
                                            <DynamicIcon name={link.icon} className="h-4 w-4" />
                                            {link.platform_name}
                                        </a>
                                    ))}
                                </div>
                            </div>
                        )}
                    </motion.div>

                    <motion.div
                        initial={{ opacity: 0, y: 16 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true, amount: 0.15 }}
                        className="lg:col-span-7"
                    >
                        <form
                            onSubmit={handleSubmit}
                            className="rounded-3xl border border-[#303238] bg-[#191B20] p-6 sm:p-8"
                        >
                            {(flash?.success || wasSuccessful) && (
                                <div className="mb-6 flex items-center gap-2.5 rounded-xl border border-[var(--accent)]/40 bg-[var(--accent)]/10 p-4 text-sm text-[var(--accent)]">
                                    <CheckCircle2 className="h-5 w-5 shrink-0" />
                                    <span>{flash?.success || 'Message sent successfully!'}</span>
                                </div>
                            )}

                            {/* Honeypot field for spam bots */}
                            <div className="hidden" aria-hidden="true">
                                <label htmlFor="website">Website</label>
                                <input
                                    id="website"
                                    type="text"
                                    tabIndex={-1}
                                    autoComplete="off"
                                    value={data.website}
                                    onChange={(e) => setData('website', e.target.value)}
                                />
                            </div>

                            <div className="grid gap-5 sm:grid-cols-2">
                                <div>
                                    <label htmlFor="contact-name" className="mb-2 block text-xs font-semibold uppercase tracking-wider text-[#B7BAC2]">
                                        Name
                                    </label>
                                    <input
                                        id="contact-name"
                                        type="text"
                                        required
                                        value={data.name}
                                        onChange={(e) => setData('name', e.target.value)}
                                        placeholder="Your name"
                                        className="w-full rounded-xl border border-[#303238] bg-[#101114] px-4 py-3 text-sm text-white placeholder-[#B7BAC2]/50 focus:border-[var(--accent)] focus:outline-none"
                                    />
                                    {errors.name && <p className="mt-1.5 text-xs text-red-400">{errors.name}</p>}
                                </div>

                                <div>
                                    <label htmlFor="contact-email" className="mb-2 block text-xs font-semibold uppercase tracking-wider text-[#B7BAC2]">
                                        Email
                                    </label>
                                    <input
                                        id="contact-email"
                                        type="email"
                                        required
                                        value={data.email}
                                        onChange={(e) => setData('email', e.target.value)}
                                        placeholder="you@example.com"
                                        className="w-full rounded-xl border border-[#303238] bg-[#101114] px-4 py-3 text-sm text-white placeholder-[#B7BAC2]/50 focus:border-[var(--accent)] focus:outline-none"
                                    />
                                    {errors.email && <p className="mt-1.5 text-xs text-red-400">{errors.email}</p>}
                                </div>
                            </div>

                            <div className="mt-5">
                                <label htmlFor="contact-subject" className="mb-2 block text-xs font-semibold uppercase tracking-wider text-[#B7BAC2]">
                                    Subject
                                </label>
                                <input
                                    id="contact-subject"
                                    type="text"
                                    required
                                    value={data.subject}
                                    onChange={(e) => setData('subject', e.target.value)}
                                    placeholder="How can we collaborate?"
                                    className="w-full rounded-xl border border-[#303238] bg-[#101114] px-4 py-3 text-sm text-white placeholder-[#B7BAC2]/50 focus:border-[var(--accent)] focus:outline-none"
                                />
                                {errors.subject && <p className="mt-1.5 text-xs text-red-400">{errors.subject}</p>}
                            </div>

                            <div className="mt-5">
                                <label htmlFor="contact-message" className="mb-2 block text-xs font-semibold uppercase tracking-wider text-[#B7BAC2]">
                                    Message
                                </label>
                                <textarea
                                    id="contact-message"
                                    rows={5}
                                    required
                                    value={data.message}
                                    onChange={(e) => setData('message', e.target.value)}
                                    placeholder="Tell me about your project, timeline, or question..."
                                    className="w-full rounded-xl border border-[#303238] bg-[#101114] px-4 py-3 text-sm text-white placeholder-[#B7BAC2]/50 focus:border-[var(--accent)] focus:outline-none"
                                />
                                {errors.message && <p className="mt-1.5 text-xs text-red-400">{errors.message}</p>}
                            </div>

                            <button
                                type="submit"
                                disabled={processing}
                                className="mt-6 inline-flex w-full items-center justify-center gap-2 rounded-xl px-6 py-3.5 text-sm font-semibold transition hover:brightness-105 disabled:opacity-60 sm:w-auto"
                                style={{ backgroundColor: 'var(--accent)', color: 'var(--accent-fg)' }}
                            >
                                <Send className="h-4 w-4" />
                                {processing ? 'Sending...' : 'Send Message'}
                            </button>
                        </form>
                    </motion.div>
                </div>
            </div>
        </section>
    );
};
