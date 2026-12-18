import React from 'react';
import { ArrowUp } from 'lucide-react';
import { QrCodeCard } from '@/Components/QrCodeCard';
import type { Profile, SectionConfigItem, WebsiteSetting } from '@/Types/portfolio';

interface FooterSectionProps {
    settings: WebsiteSetting;
    profile: Profile | null;
    visibleSections: SectionConfigItem[];
}

export const FooterSection: React.FC<FooterSectionProps> = ({
    settings,
    profile,
    visibleSections,
}) => {
    const scrollToTop = () => {
        window.scrollTo({ top: 0, behavior: 'smooth' });
    };

    return (
        <footer className="border-t border-[#303238] bg-[#101114] py-14">
            <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
                <div className="grid gap-10 md:grid-cols-12 md:items-center">
                    <div className="md:col-span-8">
                        <div className="flex items-center gap-3">
                            {settings.logo && (
                                <img
                                    src={`/${settings.logo}`}
                                    alt={settings.website_title}
                                    className="h-8 w-8 rounded-lg border border-[#303238] object-contain bg-[#191B20] p-0.5"
                                />
                            )}
                            <span className="text-lg font-bold text-white">{settings.website_title}</span>
                        </div>

                        {(settings.footer_text || profile?.short_description) && (
                            <p className="mt-3 max-w-xl text-sm leading-relaxed text-[#B7BAC2]">
                                {settings.footer_text || profile?.short_description}
                            </p>
                        )}

                        <div className="no-print mt-6 flex flex-wrap gap-x-5 gap-y-2">
                            {visibleSections
                                .filter((s) => s.visible)
                                .map((section) => (
                                    <a
                                        key={section.key}
                                        href={`#${section.key}`}
                                        className="text-xs font-medium text-[#B7BAC2] transition hover:text-[var(--accent)]"
                                    >
                                        {section.label}
                                    </a>
                                ))}
                        </div>

                        <div className="mt-8 flex flex-wrap items-center gap-4 text-xs text-[#B7BAC2]/80">
                            <span>{settings.copyright_text}</span>
                            <button
                                type="button"
                                onClick={scrollToTop}
                                className="no-print inline-flex items-center gap-1.5 rounded-lg border border-[#303238] bg-[#191B20] px-3 py-1.5 text-xs font-medium text-white transition hover:border-[var(--accent)] hover:text-[var(--accent)]"
                            >
                                <ArrowUp className="h-3.5 w-3.5" />
                                Back to top
                            </button>
                        </div>
                    </div>

                    <div className="flex md:col-span-4 md:justify-end">
                        <QrCodeCard
                            url={settings.qr_destination_url}
                            label="Scan portfolio link"
                            compact
                        />
                    </div>
                </div>
            </div>
        </footer>
    );
};
