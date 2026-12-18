import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { DynamicIcon } from '@/Components/DynamicIcon';
import type { SkillCategory } from '@/Types/portfolio';

interface SkillsSectionProps {
    categories: SkillCategory[];
}

export const SkillsSection: React.FC<SkillsSectionProps> = ({ categories }) => {
    const [activeCategoryId, setActiveCategoryId] = useState<number | 'all'>('all');

    const nonEmptyCategories = categories.filter((c) => c.skills && c.skills.length > 0);
    if (nonEmptyCategories.length === 0) return null;

    const displayed =
        activeCategoryId === 'all'
            ? nonEmptyCategories
            : nonEmptyCategories.filter((c) => c.id === activeCategoryId);

    return (
        <section id="skills" className="border-b border-[#303238]/60 py-20 sm:py-24">
            <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
                <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
                    <div>
                        <p className="font-mono text-xs font-medium uppercase tracking-widest text-[var(--accent)]">
                            Capabilities
                        </p>
                        <h2 className="mt-2 text-3xl font-bold tracking-tight text-white sm:text-4xl">
                            Technical Skills
                        </h2>
                    </div>

                    <div className="flex flex-wrap gap-2">
                        <button
                            type="button"
                            onClick={() => setActiveCategoryId('all')}
                            className={`rounded-xl px-4 py-2 text-xs font-semibold transition ${
                                activeCategoryId === 'all'
                                    ? ''
                                    : 'border border-[#303238] bg-[#191B20] text-[#B7BAC2] hover:text-white'
                            }`}
                            style={
                                activeCategoryId === 'all'
                                    ? { backgroundColor: 'var(--accent)', color: 'var(--accent-fg)' }
                                    : undefined
                            }
                        >
                            All
                        </button>
                        {nonEmptyCategories.map((cat) => (
                            <button
                                key={cat.id}
                                type="button"
                                onClick={() => setActiveCategoryId(cat.id)}
                                className={`rounded-xl px-4 py-2 text-xs font-semibold transition ${
                                    activeCategoryId === cat.id
                                        ? ''
                                        : 'border border-[#303238] bg-[#191B20] text-[#B7BAC2] hover:text-white'
                                }`}
                                style={
                                    activeCategoryId === cat.id
                                        ? { backgroundColor: 'var(--accent)', color: 'var(--accent-fg)' }
                                        : undefined
                                }
                            >
                                {cat.name}
                            </button>
                        ))}
                    </div>
                </div>

                <div className="mt-10 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
                    {displayed.map((category, idx) => (
                        <motion.div
                            key={category.id}
                            initial={{ opacity: 0, y: 16 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true, amount: 0.12 }}
                            transition={{ duration: 0.35, delay: idx * 0.05 }}
                            className="rounded-2xl border border-[#303238] bg-[#191B20] p-6"
                        >
                            <h3 className="text-lg font-bold text-white">{category.name}</h3>
                            {category.description && (
                                <p className="mt-1 text-xs leading-relaxed text-[#B7BAC2]">
                                    {category.description}
                                </p>
                            )}

                            <div className="mt-5 space-y-3.5">
                                {category.skills.map((skill) => (
                                    <div
                                        key={skill.id}
                                        className="rounded-xl border border-[#303238]/80 bg-[#101114] p-3"
                                    >
                                        <div className="flex items-center justify-between gap-3">
                                            <div className="flex items-center gap-2.5">
                                                {skill.icon_type === 'image' && skill.icon ? (
                                                    <img
                                                        src={`/${skill.icon}`}
                                                        alt={skill.name}
                                                        className="h-5 w-5 rounded object-contain"
                                                    />
                                                ) : (
                                                    <span className="text-[var(--accent)]">
                                                        <DynamicIcon name={skill.icon} className="h-4 w-4" />
                                                    </span>
                                                )}
                                                <span className="text-sm font-medium text-white">
                                                    {skill.name}
                                                </span>
                                            </div>
                                            {skill.proficiency !== null && (
                                                <span className="font-mono text-xs text-[#B7BAC2]">
                                                    {skill.proficiency}%
                                                </span>
                                            )}
                                        </div>

                                        {skill.proficiency !== null && (
                                            <div className="mt-2 h-1.5 w-full overflow-hidden rounded-full bg-[#303238]">
                                                <div
                                                    className="h-full rounded-full transition-all duration-500"
                                                    style={{
                                                        width: `${Math.min(100, Math.max(0, skill.proficiency))}%`,
                                                        backgroundColor: 'var(--accent)',
                                                    }}
                                                />
                                            </div>
                                        )}
                                    </div>
                                ))}
                            </div>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
};
