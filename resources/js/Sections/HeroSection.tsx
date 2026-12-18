import React from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, Download, MapPin } from 'lucide-react';
import { DynamicIcon } from '@/Components/DynamicIcon';
import type { HeroSectionData, Profile, SocialLink } from '@/Types/portfolio';

interface HeroSectionProps {
    hero: HeroSectionData | null;
    profile: Profile | null;
    socialLinks: SocialLink[];
}

export const HeroSection: React.FC<HeroSectionProps> = ({ hero, profile, socialLinks }) => {
    if (!hero && !profile) return null;

    const visualImage = hero?.hero_image || profile?.profile_image;

    return (
        <section id="hero" className="relative overflow-hidden border-b border-[#303238]/60 py-20 sm:py-28">
            {/* Subtle neon ambient glow */}
            <div
                aria-hidden="true"
                className="pointer-events-none absolute -top-24 right-0 h-96 w-96 rounded-full opacity-15 blur-3xl"
                style={{ background: 'radial-gradient(circle, var(--accent) 0%, transparent 70%)' }}
            />

            <div className="relative mx-auto grid max-w-6xl items-center gap-12 px-4 sm:px-6 lg:grid-cols-12 lg:px-8">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.5 }}
                    className="lg:col-span-7"
                >
                    <div className="mb-6 flex flex-wrap items-center gap-3">
                        {profile?.availability_status && (
                            <span className="inline-flex items-center gap-2 rounded-full border border-[#303238] bg-[#191B20] px-3.5 py-1.5 text-xs font-medium text-[#B7BAC2]">
                                <span
                                    className="h-2 w-2 rounded-full"
                                    style={{
                                        backgroundColor: profile.is_available ? 'var(--accent)' : '#6b7280',
                                        boxShadow: profile.is_available ? '0 0 10px var(--accent)' : 'none',
                                    }}
                                />
                                {profile.availability_status}
                            </span>
                        )}

                        {profile?.location && (
                            <span className="inline-flex items-center gap-1.5 rounded-full border border-[#303238] bg-[#191B20]/60 px-3 py-1.5 text-xs text-[#B7BAC2]">
                                <MapPin className="h-3.5 w-3.5 text-[var(--accent)]" />
                                {profile.location}
                            </span>
                        )}
                    </div>

                    {hero?.subtitle && (
                        <p className="mb-3 font-mono text-xs font-medium uppercase tracking-widest text-[var(--accent)] sm:text-sm">
                            {hero.subtitle}
                        </p>
                    )}

                    <h1 className="text-4xl font-extrabold tracking-tight text-white sm:text-5xl lg:text-6xl lg:leading-[1.1]">
                        {hero?.main_heading || profile?.display_name}{' '}
                        {hero?.highlighted_heading && (
                            <span className="block text-[var(--accent)]">{hero.highlighted_heading}</span>
                        )}
                    </h1>

                    {(hero?.description || profile?.short_description) && (
                        <p className="mt-6 max-w-2xl text-base leading-relaxed text-[#B7BAC2] sm:text-lg">
                            {hero?.description || profile?.short_description}
                        </p>
                    )}

                    <div className="mt-8 flex flex-wrap items-center gap-4">
                        {hero?.primary_btn_label && hero?.primary_btn_url && (
                            <a
                                href={hero.primary_btn_url}
                                className="inline-flex items-center gap-2 rounded-xl px-6 py-3.5 text-sm font-semibold shadow-lg transition hover:brightness-105"
                                style={{ backgroundColor: 'var(--accent)', color: 'var(--accent-fg)' }}
                            >
                                {hero.primary_btn_label}
                                <ArrowRight className="h-4 w-4" />
                            </a>
                        )}

                        {hero?.secondary_btn_label && hero?.secondary_btn_url && (
                            <a
                                href={hero.secondary_btn_url}
                                className="inline-flex items-center gap-2 rounded-xl border border-[#303238] bg-[#191B20] px-6 py-3.5 text-sm font-semibold text-white transition hover:border-[var(--accent)] hover:text-[var(--accent)]"
                            >
                                {hero.secondary_btn_label}
                            </a>
                        )}

                        {profile?.resume_pdf && (
                            <a
                                href={`/${profile.resume_pdf}`}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="inline-flex items-center gap-2 rounded-xl border border-[#303238] bg-transparent px-5 py-3.5 text-sm font-medium text-[#B7BAC2] transition hover:border-[#B7BAC2] hover:text-white"
                            >
                                <Download className="h-4 w-4" />
                                Resume PDF
                            </a>
                        )}
                    </div>

                    {hero?.show_social_links && socialLinks.length > 0 && (
                        <div className="mt-9 flex flex-wrap items-center gap-3">
                            {socialLinks.map((link) => (
                                <a
                                    key={link.id}
                                    href={link.url}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    aria-label={link.platform_name}
                                    title={link.platform_name}
                                    className="inline-flex items-center gap-2 rounded-lg border border-[#303238] bg-[#191B20] px-3 py-2 text-xs font-medium text-[#B7BAC2] transition hover:border-[var(--accent)] hover:text-[var(--accent)]"
                                >
                                    <DynamicIcon name={link.icon} className="h-4 w-4" />
                                    <span>{link.platform_name}</span>
                                </a>
                            ))}
                        </div>
                    )}
                </motion.div>

                <motion.div
                    initial={{ opacity: 0, scale: 0.96 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ duration: 0.55, delay: 0.1 }}
                    className="lg:col-span-5"
                >
                    <div className="relative mx-auto max-w-md rounded-3xl border border-[#303238] bg-[#191B20] p-4 shadow-2xl">
                        {visualImage ? (
                            <div className="overflow-hidden rounded-2xl border border-[#303238]/80 bg-[#101114]">
                                <img
                                    src={`/${visualImage}`}
                                    alt={profile?.display_name || hero?.main_heading || 'Portfolio visual'}
                                    className="aspect-[4/4.3] w-full object-cover"
                                />
                            </div>
                        ) : (
                            <div className="flex aspect-[4/4.1] flex-col justify-between rounded-2xl border border-[#303238] bg-[#101114] p-6">
                                <div className="flex items-center justify-between">
                                    <div className="flex gap-1.5">
                                        <span className="h-2.5 w-2.5 rounded-full bg-[#303238]" />
                                        <span className="h-2.5 w-2.5 rounded-full bg-[#303238]" />
                                        <span className="h-2.5 w-2.5 rounded-full bg-[var(--accent)]" />
                                    </div>
                                    <span className="font-mono text-[11px] text-[#B7BAC2]">profile.json</span>
                                </div>
                                <div className="space-y-3 font-mono text-xs text-[#B7BAC2]">
                                    <p>
                                        <span className="text-[var(--accent)]">const</span> engineer = {'{'}
                                    </p>
                                    <p className="pl-4">
                                        name: <span className="text-white">"{profile?.display_name || 'Portfolio'}"</span>,
                                    </p>
                                    <p className="pl-4">
                                        role: <span className="text-white">"{profile?.professional_title || 'Developer'}"</span>,
                                    </p>
                                    {profile?.location && (
                                        <p className="pl-4">
                                            base: <span className="text-white">"{profile.location}"</span>,
                                        </p>
                                    )}
                                    <p className="pl-4">
                                        mode: <span className="text-[var(--accent)]">"dynamic-cms"</span>
                                    </p>
                                    <p>{'};'}</p>
                                </div>
                                <div className="rounded-xl border border-[#303238] bg-[#191B20] px-4 py-3">
                                    <p className="text-xs font-semibold text-white">{profile?.display_name}</p>
                                    <p className="text-xs text-[#B7BAC2]">{profile?.professional_title}</p>
                                </div>
                            </div>
                        )}
                    </div>
                </motion.div>
            </div>
        </section>
    );
};
