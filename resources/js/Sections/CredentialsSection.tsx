import React from 'react';
import { motion } from 'framer-motion';
import { Award, ExternalLink, FileText, GraduationCap } from 'lucide-react';
import type { Certification, Education } from '@/Types/portfolio';

interface CredentialsSectionProps {
    education: Education[];
    certifications: Certification[];
}

export const CredentialsSection: React.FC<CredentialsSectionProps> = ({
    education,
    certifications,
}) => {
    if (education.length === 0 && certifications.length === 0) return null;

    return (
        <section id="education" className="border-b border-[#303238]/60 py-20 sm:py-24">
            <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
                <div>
                    <p className="font-mono text-xs font-medium uppercase tracking-widest text-[var(--accent)]">
                        Academic & Verified
                    </p>
                    <h2 className="mt-2 text-3xl font-bold tracking-tight text-white sm:text-4xl">
                        Education & Certifications
                    </h2>
                </div>

                <div className="mt-10 grid gap-8 lg:grid-cols-2">
                    {/* Education */}
                    {education.length > 0 && (
                        <div>
                            <h3 className="mb-4 flex items-center gap-2 text-base font-semibold text-white">
                                <GraduationCap className="h-5 w-5 text-[var(--accent)]" />
                                Education
                            </h3>
                            <div className="space-y-4">
                                {education.map((edu, idx) => (
                                    <motion.div
                                        key={edu.id}
                                        initial={{ opacity: 0, y: 14 }}
                                        whileInView={{ opacity: 1, y: 0 }}
                                        viewport={{ once: true, amount: 0.15 }}
                                        transition={{ duration: 0.35, delay: idx * 0.04 }}
                                        className="rounded-2xl border border-[#303238] bg-[#191B20] p-5"
                                    >
                                        <div className="flex items-start gap-4">
                                            <div className="flex h-11 w-11 shrink-0 items-center justify-center overflow-hidden rounded-xl border border-[#303238] bg-[#101114]">
                                                {edu.institution_logo ? (
                                                    <img
                                                        src={`/${edu.institution_logo}`}
                                                        alt={edu.institution_name}
                                                        className="h-full w-full object-contain p-1"
                                                    />
                                                ) : (
                                                    <GraduationCap className="h-5 w-5 text-[var(--accent)]" />
                                                )}
                                            </div>
                                            <div className="flex-1">
                                                <div className="flex flex-wrap items-center justify-between gap-2">
                                                    <h4 className="font-bold text-white">{edu.qualification}</h4>
                                                    <span className="font-mono text-xs text-[var(--accent)]">
                                                        {edu.start_year} — {edu.completion_year || 'Present'}
                                                    </span>
                                                </div>
                                                <p className="mt-0.5 text-sm text-[#B7BAC2]">
                                                    {edu.institution_name}
                                                    {edu.field_of_study ? ` · ${edu.field_of_study}` : ''}
                                                </p>
                                                {edu.grade && (
                                                    <p className="mt-1.5 inline-block rounded-md border border-[#303238] bg-[#101114] px-2 py-0.5 font-mono text-xs text-white">
                                                        {edu.grade}
                                                    </p>
                                                )}
                                                {edu.description && (
                                                    <p className="mt-2.5 text-sm leading-relaxed text-[#B7BAC2]">
                                                        {edu.description}
                                                    </p>
                                                )}
                                            </div>
                                        </div>
                                    </motion.div>
                                ))}
                            </div>
                        </div>
                    )}

                    {/* Certifications */}
                    {certifications.length > 0 && (
                        <div>
                            <h3 className="mb-4 flex items-center gap-2 text-base font-semibold text-white">
                                <Award className="h-5 w-5 text-[var(--accent)]" />
                                Certifications
                            </h3>
                            <div className="space-y-4">
                                {certifications.map((cert, idx) => (
                                    <motion.div
                                        key={cert.id}
                                        initial={{ opacity: 0, y: 14 }}
                                        whileInView={{ opacity: 1, y: 0 }}
                                        viewport={{ once: true, amount: 0.15 }}
                                        transition={{ duration: 0.35, delay: idx * 0.04 }}
                                        className="rounded-2xl border border-[#303238] bg-[#191B20] p-5"
                                    >
                                        <div className="flex flex-wrap items-start justify-between gap-2">
                                            <div>
                                                <h4 className="font-bold text-white">{cert.name}</h4>
                                                <p className="mt-0.5 text-sm text-[var(--accent)]">
                                                    {cert.issuing_organization}
                                                </p>
                                            </div>
                                            {cert.issue_date && (
                                                <span className="font-mono text-xs text-[#B7BAC2]">
                                                    Issued {cert.issue_date}
                                                </span>
                                            )}
                                        </div>

                                        {cert.description && (
                                            <p className="mt-2.5 text-sm leading-relaxed text-[#B7BAC2]">
                                                {cert.description}
                                            </p>
                                        )}

                                        {(cert.credential_url || cert.certificate_file) && (
                                            <div className="mt-4 flex flex-wrap gap-3">
                                                {cert.credential_url && (
                                                    <a
                                                        href={cert.credential_url}
                                                        target="_blank"
                                                        rel="noopener noreferrer"
                                                        className="inline-flex items-center gap-1.5 rounded-lg border border-[#303238] bg-[#101114] px-3 py-1.5 text-xs font-medium text-white transition hover:border-[var(--accent)] hover:text-[var(--accent)]"
                                                    >
                                                        <ExternalLink className="h-3.5 w-3.5" />
                                                        Verify Credential
                                                    </a>
                                                )}
                                                {cert.certificate_file && (
                                                    <a
                                                        href={`/${cert.certificate_file}`}
                                                        target="_blank"
                                                        rel="noopener noreferrer"
                                                        className="inline-flex items-center gap-1.5 rounded-lg border border-[#303238] bg-[#101114] px-3 py-1.5 text-xs font-medium text-[#B7BAC2] transition hover:border-[var(--accent)] hover:text-white"
                                                    >
                                                        <FileText className="h-3.5 w-3.5" />
                                                        View Certificate
                                                    </a>
                                                )}
                                            </div>
                                        )}
                                    </motion.div>
                                ))}
                            </div>
                        </div>
                    )}
                </div>
            </div>
        </section>
    );
};
