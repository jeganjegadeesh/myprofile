import React, { useEffect, useState } from 'react';
import { Head } from '@inertiajs/react';
import { ArrowUp } from 'lucide-react';
import { Navbar } from '@/Sections/Navbar';
import { HeroSection } from '@/Sections/HeroSection';
import { AboutSection } from '@/Sections/AboutSection';
import { SkillsSection } from '@/Sections/SkillsSection';
import { ProjectsSection } from '@/Sections/ProjectsSection';
import { ExperienceSection } from '@/Sections/ExperienceSection';
import { CredentialsSection } from '@/Sections/CredentialsSection';
import { ContactSection } from '@/Sections/ContactSection';
import { FooterSection } from '@/Sections/FooterSection';
import type { PublicPortfolioPayload } from '@/Types/portfolio';

export interface DesignViewProps {
    portfolio: PublicPortfolioPayload;
}

export const DesignAView: React.FC<DesignViewProps> = ({ portfolio }) => {
    const [showBackToTop, setShowBackToTop] = useState(false);

    useEffect(() => {
        const onScroll = () => setShowBackToTop(window.scrollY > 500);
        window.addEventListener('scroll', onScroll, { passive: true });
        return () => window.removeEventListener('scroll', onScroll);
    }, []);

    const {
        contactAction,
        settings,
        profile,
        hero,
        about,
        skillCategories,
        projectCategories,
        projects,
        experiences,
        education,
        certifications,
        socialLinks,
    } = portfolio;

    const sectionRenderers: Record<string, React.ReactNode> = {
        hero: <HeroSection key="hero" hero={hero} profile={profile} socialLinks={socialLinks} />,
        about: <AboutSection key="about" about={about} profile={profile} />,
        skills: <SkillsSection key="skills" categories={skillCategories} />,
        projects: <ProjectsSection key="projects" projects={projects} categories={projectCategories} />,
        experience: <ExperienceSection key="experience" experiences={experiences} />,
        education: (
            <CredentialsSection
                key="education"
                education={education}
                certifications={certifications}
            />
        ),
        contact: (
            <ContactSection
                key="contact"
                settings={settings}
                profile={profile}
                socialLinks={socialLinks}
                contactAction={contactAction}
            />
        ),
    };

    const visibleNavSections = settings.section_config.filter((item) => {
        if (!item.visible) return false;
        if (item.key === 'about' && (!about || !about.is_visible)) return false;
        if (item.key === 'skills' && skillCategories.every((c) => c.skills.length === 0)) return false;
        if (item.key === 'projects' && projects.length === 0) return false;
        if (item.key === 'experience' && experiences.length === 0) return false;
        if (item.key === 'education' && education.length === 0 && certifications.length === 0) return false;
        return true;
    });

    return (
        <div
            className="min-h-screen bg-[#101114] text-white"
            style={
                {
                    '--accent': settings.theme_accent_color || '#C5F467',
                    '--accent-fg': settings.theme_accent_fg || '#101114',
                } as React.CSSProperties
            }
        >
            <Head title={settings.seo_title || settings.website_title} />

            <Navbar settings={settings} profile={profile} visibleSections={visibleNavSections} />

            <main>
                {settings.section_config.map((section) =>
                    section.visible ? sectionRenderers[section.key] ?? null : null
                )}
            </main>

            <FooterSection
                settings={settings}
                profile={profile}
                visibleSections={visibleNavSections}
            />

            {showBackToTop && (
                <button
                    type="button"
                    aria-label="Back to top"
                    onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
                    className="no-print fixed bottom-6 right-6 z-30 flex h-11 w-11 items-center justify-center rounded-full border border-[#303238] bg-[#191B20] text-white shadow-xl transition hover:border-[var(--accent)] hover:text-[var(--accent)]"
                >
                    <ArrowUp className="h-5 w-5" />
                </button>
            )}
        </div>
    );
};
