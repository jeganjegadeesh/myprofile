import React, { useState } from 'react';
import { Download, Menu, X } from 'lucide-react';
import type { Profile, SectionConfigItem, WebsiteSetting } from '@/Types/portfolio';

interface NavbarProps {
    settings: WebsiteSetting;
    profile: Profile | null;
    visibleSections: SectionConfigItem[];
}

export const Navbar: React.FC<NavbarProps> = ({ settings, profile, visibleSections }) => {
    const [mobileOpen, setMobileOpen] = useState(false);

    const navItems = visibleSections.filter((s) => s.visible);

    const handleNavClick = () => {
        setMobileOpen(false);
    };

    return (
        <header className="no-print sticky top-0 z-40 border-b border-[#303238]/80 bg-[#101114]/85 backdrop-blur-xl">
            <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-3.5 sm:px-6 lg:px-8">
                <a
                    href="#hero"
                    className="flex items-center gap-2.5 text-base font-bold tracking-tight text-white transition hover:opacity-90"
                >
                    {settings.logo ? (
                        <img
                            src={`/${settings.logo}`}
                            alt={settings.website_title}
                            className="h-8 w-8 rounded-lg border border-[#303238] object-contain bg-[#191B20] p-0.5"
                        />
                    ) : (
                        <span
                            className="flex h-8 w-8 items-center justify-center rounded-lg font-mono text-sm font-bold"
                            style={{ backgroundColor: 'var(--accent)', color: 'var(--accent-fg)' }}
                        >
                            {(settings.website_title || profile?.display_name || 'P').charAt(0).toUpperCase()}
                        </span>
                    )}
                    <span className="truncate max-w-[180px] sm:max-w-xs">{settings.website_title}</span>
                </a>

                <nav aria-label="Primary Navigation" className="hidden items-center gap-6 md:flex">
                    {navItems.map((item) => (
                        <a
                            key={item.key}
                            href={`#${item.key}`}
                            className="text-sm font-medium text-[#B7BAC2] transition hover:text-[var(--accent)]"
                        >
                            {item.label}
                        </a>
                    ))}

                    {profile?.resume_pdf && (
                        <a
                            href={`/${profile.resume_pdf}`}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-1.5 rounded-lg px-3.5 py-2 text-xs font-semibold transition hover:brightness-105"
                            style={{ backgroundColor: 'var(--accent)', color: 'var(--accent-fg)' }}
                        >
                            <Download className="h-3.5 w-3.5" />
                            Resume
                        </a>
                    )}
                </nav>

                <button
                    type="button"
                    aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
                    aria-expanded={mobileOpen}
                    onClick={() => setMobileOpen((prev) => !prev)}
                    className="inline-flex items-center justify-center rounded-lg border border-[#303238] bg-[#191B20] p-2 text-white transition hover:border-[var(--accent)] md:hidden"
                >
                    {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
                </button>
            </div>

            {mobileOpen && (
                <div className="border-t border-[#303238] bg-[#101114] px-4 py-4 md:hidden">
                    <div className="flex flex-col gap-3">
                        {navItems.map((item) => (
                            <a
                                key={item.key}
                                href={`#${item.key}`}
                                onClick={handleNavClick}
                                className="rounded-lg px-3 py-2 text-sm font-medium text-[#B7BAC2] transition hover:bg-[#191B20] hover:text-[var(--accent)]"
                            >
                                {item.label}
                            </a>
                        ))}

                        {profile?.resume_pdf && (
                            <a
                                href={`/${profile.resume_pdf}`}
                                target="_blank"
                                rel="noopener noreferrer"
                                onClick={handleNavClick}
                                className="mt-1 inline-flex items-center justify-center gap-2 rounded-lg px-4 py-2.5 text-sm font-semibold"
                                style={{ backgroundColor: 'var(--accent)', color: 'var(--accent-fg)' }}
                            >
                                <Download className="h-4 w-4" />
                                Download Resume
                            </a>
                        )}
                    </div>
                </div>
            )}
        </header>
    );
};
