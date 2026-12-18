import React from 'react';
import { motion } from 'framer-motion';
import { Briefcase, Calendar } from 'lucide-react';
import type { Experience } from '@/Types/portfolio';

interface ExperienceSectionProps {
    experiences: Experience[];
}

function formatMonthYear(dateString: string | null): string {
    if (!dateString) return '';
    const d = new Date(`${dateString}T00:00:00`);
    if (Number.isNaN(d.getTime())) return dateString;
    return d.toLocaleDateString('en-US', { month: 'short', year: 'numeric' });
}

export const ExperienceSection: React.FC<ExperienceSectionProps> = ({ experiences }) => {
    if (experiences.length === 0) return null;

    return (
        <section id="experience" className="border-b border-[#303238]/60 py-20 sm:py-24">
            <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
                <div>
                    <p className="font-mono text-xs font-medium uppercase tracking-widest text-[var(--accent)]">
                        Career Path
                    </p>
                    <h2 className="mt-2 text-3xl font-bold tracking-tight text-white sm:text-4xl">
                        Work Experience
                    </h2>
                </div>

                <div className="relative mt-10 space-y-6 before:absolute before:left-5 before:top-4 before:hidden before:h-[calc(100%-2rem)] before:w-px before:bg-[#303238] sm:before:block">
                    {experiences.map((exp, idx) => (
                        <motion.div
                            key={exp.id}
                            initial={{ opacity: 0, y: 16 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true, amount: 0.15 }}
                            transition={{ duration: 0.35, delay: idx * 0.05 }}
                            className="relative sm:pl-14"
                        >
                            <span
                                className="absolute left-3.5 top-6 hidden h-3 w-3 rounded-full border-2 border-[#101114] sm:block"
                                style={{ backgroundColor: 'var(--accent)' }}
                            />

                            <div className="rounded-2xl border border-[#303238] bg-[#191B20] p-6 transition hover:border-[var(--accent)]/60">
                                <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
                                    <div className="flex items-start gap-4">
                                        <div className="flex h-12 w-12 shrink-0 items-center justify-center overflow-hidden rounded-xl border border-[#303238] bg-[#101114]">
                                            {exp.company_logo ? (
                                                <img
                                                    src={`/${exp.company_logo}`}
                                                    alt={exp.company_name}
                                                    className="h-full w-full object-contain p-1.5"
                                                />
                                            ) : (
                                                <Briefcase className="h-5 w-5 text-[var(--accent)]" />
                                            )}
                                        </div>
                                        <div>
                                            <h3 className="text-lg font-bold text-white">{exp.job_title}</h3>
                                            <p className="text-sm font-medium text-[var(--accent)]">
                                                {exp.company_name}
                                            </p>
                                        </div>
                                    </div>

                                    <div className="flex flex-wrap items-center gap-2 text-xs text-[#B7BAC2]">
                                        {exp.employment_type && (
                                            <span className="rounded-lg border border-[#303238] bg-[#101114] px-2.5 py-1 font-medium">
                                                {exp.employment_type}
                                            </span>
                                        )}
                                        <span className="inline-flex items-center gap-1.5 rounded-lg border border-[#303238] bg-[#101114] px-2.5 py-1 font-mono">
                                            <Calendar className="h-3.5 w-3.5 text-[var(--accent)]" />
                                            {formatMonthYear(exp.start_date)} —{' '}
                                            {exp.is_current ? 'Present' : formatMonthYear(exp.end_date)}
                                        </span>
                                    </div>
                                </div>

                                {exp.description && (
                                    <p className="mt-4 text-sm leading-relaxed text-[#B7BAC2]">
                                        {exp.description}
                                    </p>
                                )}

                                {exp.responsibilities.length > 0 && (
                                    <ul className="mt-4 space-y-2 text-sm text-[#B7BAC2]">
                                        {exp.responsibilities.map((item) => (
                                            <li key={item.id} className="flex items-start gap-2.5">
                                                <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[var(--accent)]" />
                                                <span>{item.responsibility}</span>
                                            </li>
                                        ))}
                                    </ul>
                                )}

                                {exp.technologies.length > 0 && (
                                    <div className="mt-5 flex flex-wrap gap-2">
                                        {exp.technologies.map((tech) => (
                                            <span
                                                key={tech.id}
                                                className="rounded-lg border border-[#303238] bg-[#101114] px-2.5 py-1 text-xs font-medium text-white"
                                            >
                                                {tech.name}
                                            </span>
                                        ))}
                                    </div>
                                )}
                            </div>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
};
