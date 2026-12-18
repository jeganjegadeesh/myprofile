import React from 'react';
import { motion } from 'framer-motion';
import { DynamicIcon } from '@/Components/DynamicIcon';
import type { AboutSectionData, Profile } from '@/Types/portfolio';

interface AboutSectionProps {
    about: AboutSectionData | null;
    profile: Profile | null;
}

export const AboutSection: React.FC<AboutSectionProps> = ({ about, profile }) => {
    if (!about || !about.is_visible) return null;

    const image = about.about_image || profile?.profile_image;

    return (
        <section id="about" className="border-b border-[#303238]/60 py-20 sm:py-24">
            <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: 0.15 }}
                    transition={{ duration: 0.45 }}
                >
                    <p className="font-mono text-xs font-medium uppercase tracking-widest text-[var(--accent)]">
                        Overview
                    </p>
                    <h2 className="mt-2 text-3xl font-bold tracking-tight text-white sm:text-4xl">
                        {about.section_title}
                    </h2>
                </motion.div>

                <div className="mt-10 grid gap-10 lg:grid-cols-12 lg:items-start">
                    {image && (
                        <motion.div
                            initial={{ opacity: 0, y: 16 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true, amount: 0.15 }}
                            className="lg:col-span-4"
                        >
                            <div className="overflow-hidden rounded-2xl border border-[#303238] bg-[#191B20] p-2">
                                <img
                                    src={`/${image}`}
                                    alt={profile?.display_name || about.section_title}
                                    loading="lazy"
                                    className="aspect-square w-full rounded-xl object-cover"
                                />
                            </div>
                        </motion.div>
                    )}

                    <motion.div
                        initial={{ opacity: 0, y: 16 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true, amount: 0.15 }}
                        className={image ? 'lg:col-span-8' : 'lg:col-span-12'}
                    >
                        {about.introduction && (
                            <p className="text-xl font-semibold leading-snug text-white sm:text-2xl">
                                {about.introduction}
                            </p>
                        )}

                        {about.description && (
                            <div className="mt-5 space-y-4 whitespace-pre-line text-base leading-relaxed text-[#B7BAC2]">
                                {about.description}
                            </div>
                        )}

                        {about.statistics && about.statistics.length > 0 && (
                            <div className="mt-8 grid grid-cols-2 gap-4 sm:grid-cols-4">
                                {about.statistics.map((stat) => (
                                    <div
                                        key={stat.id}
                                        className="rounded-2xl border border-[#303238] bg-[#191B20] p-4 transition hover:border-[var(--accent)]/60"
                                    >
                                        <div className="text-2xl font-extrabold text-white sm:text-3xl">
                                            {stat.value}
                                            {stat.suffix && (
                                                <span className="text-[var(--accent)]">{stat.suffix}</span>
                                            )}
                                        </div>
                                        <p className="mt-1 text-xs font-medium text-[#B7BAC2]">{stat.label}</p>
                                    </div>
                                ))}
                            </div>
                        )}
                    </motion.div>
                </div>

                {about.highlights && about.highlights.length > 0 && (
                    <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
                        {about.highlights.map((item, idx) => (
                            <motion.div
                                key={item.id}
                                initial={{ opacity: 0, y: 16 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true, amount: 0.15 }}
                                transition={{ duration: 0.35, delay: idx * 0.05 }}
                                className="rounded-2xl border border-[#303238] bg-[#191B20] p-6 transition hover:border-[var(--accent)]/70"
                            >
                                <div
                                    className="mb-4 inline-flex h-10 w-10 items-center justify-center rounded-xl border border-[#303238] bg-[#101114] text-[var(--accent)]"
                                >
                                    <DynamicIcon name={item.icon} className="h-5 w-5" />
                                </div>
                                <h3 className="text-base font-semibold text-white">{item.title}</h3>
                                {item.description && (
                                    <p className="mt-2 text-sm leading-relaxed text-[#B7BAC2]">
                                        {item.description}
                                    </p>
                                )}
                            </motion.div>
                        ))}
                    </div>
                )}
            </div>
        </section>
    );
};
