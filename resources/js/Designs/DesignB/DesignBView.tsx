import React, { useEffect, useRef, useState } from 'react';
import { Head, useForm, usePage } from '@inertiajs/react';
import { motion, useScroll, useTransform } from 'framer-motion';
import {
    ArrowUp,
    Award,
    Briefcase,
    Calendar,
    CheckCircle2,
    ChevronLeft,
    ChevronRight,
    Download,
    ExternalLink,
    FileText,
    GraduationCap,
    Layers,
    Mail,
    MapPin,
    Menu,
    Phone,
    RotateCw,
    Send,
    Star,
    X,
} from 'lucide-react';
import { DynamicIcon, GithubIcon } from '@/Components/DynamicIcon';
import { QrCodeCard } from '@/Components/QrCodeCard';
import {
    ClayCube,
    ClayPill,
    ClayPyramid,
    ClaySphere,
    ClayStar,
    ScrollDownStamp,
} from '@/Designs/DesignB/ClayShapes';
import type { DesignViewProps } from '@/Designs/DesignA/DesignAView';
import type { Project, SharedPageProps, Skill } from '@/Types/portfolio';

function formatMonthYear(dateString: string | null): string {
    if (!dateString) return '';
    const d = new Date(`${dateString}T00:00:00`);
    if (Number.isNaN(d.getTime())) return dateString;
    return d.toLocaleDateString('en-US', { month: 'short', year: 'numeric' });
}

const SkillFlipCard: React.FC<{ skill: Skill; categoryName: string }> = ({ skill, categoryName }) => {
    const [flipped, setFlipped] = useState(false);

    return (
        <button
            type="button"
            onClick={() => setFlipped((prev) => !prev)}
            className="group perspective-1000 h-56 w-full text-left focus:outline-none"
            aria-label={`${skill.name} — tap to flip card`}
        >
            <div
                className={`preserve-3d relative h-full w-full transition-transform duration-500 ${
                    flipped ? 'rotate-y-180' : ''
                }`}
            >
                {/* Front Face */}
                <div className="backface-hidden absolute inset-0 flex flex-col items-center justify-between rounded-[32px] border-[12px] border-[#F2F3FF] bg-white p-5 shadow-sm transition group-hover:border-[#E5E7FF]">
                    <span className="self-end text-[10px] font-semibold uppercase tracking-widest text-[#808080] opacity-0 transition group-hover:opacity-100">
                        Tap to Flip
                    </span>

                    <div className="flex flex-col items-center gap-3">
                        <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-[#FAFAFA] text-[#1A1A1A] ring-1 ring-black/5">
                            {skill.icon_type === 'image' && skill.icon ? (
                                <img src={`/${skill.icon}`} alt={skill.name} className="h-8 w-8 object-contain" />
                            ) : (
                                <DynamicIcon name={skill.icon} className="h-7 w-7 text-[#6670FF]" />
                            )}
                        </div>
                        <h3 className="text-center text-lg font-bold tracking-tight text-black">
                            {skill.name}
                        </h3>
                    </div>

                    <span className="inline-flex items-center gap-1 text-[11px] font-medium text-[#808080]">
                        <RotateCw className="h-3 w-3" />
                        {categoryName}
                    </span>
                </div>

                {/* Back Face */}
                <div className="backface-hidden rotate-y-180 absolute inset-0 flex flex-col items-center justify-center rounded-[32px] border-[12px] border-[#F2F3FF] bg-[#6670FF] p-5 text-center text-white shadow-sm">
                    <p className="text-xs font-semibold uppercase tracking-widest text-white/75">
                        {categoryName}
                    </p>
                    <h4 className="mt-1 text-xl font-extrabold">{skill.name}</h4>
                    {skill.proficiency !== null && (
                        <div className="mt-4 w-full max-w-[160px]">
                            <div className="mb-1 flex justify-between text-xs font-semibold">
                                <span>Proficiency</span>
                                <span>{skill.proficiency}%</span>
                            </div>
                            <div className="h-2 w-full overflow-hidden rounded-full bg-white/25">
                                <div
                                    className="h-full rounded-full bg-white"
                                    style={{ width: `${Math.min(100, Math.max(0, skill.proficiency))}%` }}
                                />
                            </div>
                        </div>
                    )}
                    <span className="mt-4 text-[11px] text-white/80">Tap to flip back</span>
                </div>
            </div>
        </button>
    );
};

export const DesignBView: React.FC<DesignViewProps> = ({ portfolio }) => {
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

    const { flash } = usePage<SharedPageProps>().props;
    const [mobileOpen, setMobileOpen] = useState(false);
    const [activeSection, setActiveSection] = useState<string>('hero');
    const [activeSkillCat, setActiveSkillCat] = useState<number | 'all'>('all');
    const [activeProjCat, setActiveProjCat] = useState<number | 'all'>('all');
    const [selectedProject, setSelectedProject] = useState<Project | null>(null);
    const [galleryIndex, setGalleryIndex] = useState(0);
    const [showBackToTop, setShowBackToTop] = useState(false);

    const aboutSectionRef = useRef<HTMLElement | null>(null);
    const { scrollYProgress: aboutProgress } = useScroll({
        target: aboutSectionRef,
        offset: ['start start', 'end start'],
    });
    const aboutBlur = useTransform(aboutProgress, [0, 0.7], ['blur(0px)', 'blur(6px)']);
    const aboutOpacity = useTransform(aboutProgress, [0, 0.75], [1, 0.25]);

    const contactForm = useForm({
        name: '',
        email: '',
        subject: '',
        message: '',
        website: '',
    });

    const visibleSections = settings.section_config.filter((item) => {
        if (!item.visible) return false;
        if (item.key === 'about' && (!about || !about.is_visible)) return false;
        if (item.key === 'skills' && skillCategories.every((c) => c.skills.length === 0)) return false;
        if (item.key === 'projects' && projects.length === 0) return false;
        if (item.key === 'experience' && experiences.length === 0) return false;
        if (item.key === 'education' && education.length === 0 && certifications.length === 0) return false;
        return true;
    });

    useEffect(() => {
        const onScroll = () => {
            setShowBackToTop(window.scrollY > 500);
            const scrollPos = window.scrollY + 180;
            for (let i = visibleSections.length - 1; i >= 0; i--) {
                const el = document.getElementById(visibleSections[i].key);
                if (el && el.offsetTop <= scrollPos) {
                    setActiveSection(visibleSections[i].key);
                    break;
                }
            }
        };
        window.addEventListener('scroll', onScroll, { passive: true });
        return () => window.removeEventListener('scroll', onScroll);
    }, [visibleSections]);

    useEffect(() => {
        const onKey = (e: KeyboardEvent) => {
            if (e.key === 'Escape') setSelectedProject(null);
        };
        if (selectedProject) {
            window.addEventListener('keydown', onKey);
            document.body.style.overflow = 'hidden';
        }
        return () => {
            window.removeEventListener('keydown', onKey);
            document.body.style.overflow = '';
        };
    }, [selectedProject]);

    const displayName = profile?.display_name || settings.website_title;
    const marqueeText = displayName.toUpperCase();
    const heroImage = hero?.hero_image || profile?.profile_image;
    const contactEmail = settings.contact_email || profile?.professional_email;

    const nonEmptySkillCats = skillCategories.filter((c) => c.skills && c.skills.length > 0);
    const displayedSkillCats =
        activeSkillCat === 'all'
            ? nonEmptySkillCats
            : nonEmptySkillCats.filter((c) => c.id === activeSkillCat);

    const filteredProjects =
        activeProjCat === 'all'
            ? projects
            : projects.filter((p) => p.project_category_id === activeProjCat);

    const selectedImages = selectedProject
        ? [
              ...(selectedProject.thumbnail
                  ? [{ id: 0, image_path: selectedProject.thumbnail, caption: selectedProject.title }]
                  : []),
              ...selectedProject.images.map((img) => ({
                  id: img.id,
                  image_path: img.image_path,
                  caption: img.caption || selectedProject.title,
              })),
          ]
        : [];

    // Build tilted About narrative cards dynamically from about content + highlights
    const aboutCards: Array<{ title: string; body: string }> = [];
    if (about?.introduction) {
        aboutCards.push({ title: 'Overview', body: about.introduction });
    }
    if (about?.description) {
        about.description
            .split(/\n\s*\n/)
            .map((p) => p.trim())
            .filter(Boolean)
            .forEach((paragraph, idx) => {
                aboutCards.push({
                    title: idx === 0 ? 'Background' : `Focus ${idx + 1}`,
                    body: paragraph,
                });
            });
    }

    const renderSection = (key: string) => {
        switch (key) {
            case 'hero':
                return (
                    <section
                        id="hero"
                        key="hero"
                        className="relative overflow-hidden pb-20 pt-28 sm:pb-28 sm:pt-36"
                    >
                        {/* Floating 3D clay shapes */}
                        <ClayPyramid className="pointer-events-none absolute left-[6%] top-28 hidden h-14 w-14 sm:block" />
                        <ClaySphere className="pointer-events-none absolute right-[8%] top-32 hidden h-12 w-12 sm:block" />
                        <ClayStar className="pointer-events-none absolute left-[10%] bottom-28 hidden h-14 w-14 md:block" />
                        <ClayCube className="pointer-events-none absolute right-[10%] bottom-24 hidden h-12 w-12 md:block" />

                        <div className="mx-auto max-w-4xl px-4 text-center sm:px-6">
                            {profile?.availability_status && (
                                <span className="mb-5 inline-flex items-center gap-2 rounded-full border border-[#6670FF]/20 bg-[#F2F3FF] px-4 py-1.5 text-xs font-semibold text-[#1A1A1A]">
                                    <span
                                        className="h-2 w-2 rounded-full"
                                        style={{
                                            backgroundColor: profile.is_available ? '#059669' : '#808080',
                                        }}
                                    />
                                    {profile.availability_status}
                                </span>
                            )}

                            <motion.h1
                                initial={{ opacity: 0, y: 18 }}
                                animate={{ opacity: 1, y: 0 }}
                                transition={{ duration: 0.45 }}
                                className="text-4xl font-extrabold tracking-tight text-black sm:text-5xl lg:text-[56px] lg:leading-[1.15]"
                            >
                                {hero?.main_heading ? (
                                    <>
                                        {hero.main_heading}{' '}
                                        {hero.highlighted_heading && (
                                            <span
                                                className="italic text-[#6670FF]"
                                                style={{ fontFamily: 'var(--font-serif-accent)' }}
                                            >
                                                {hero.highlighted_heading}
                                            </span>
                                        )}
                                    </>
                                ) : (
                                    <>
                                        Hi, I&apos;m{' '}
                                        <span
                                            className="italic text-[#6670FF]"
                                            style={{ fontFamily: 'var(--font-serif-accent)' }}
                                        >
                                            {displayName}!
                                        </span>
                                    </>
                                )}
                            </motion.h1>

                            {(hero?.subtitle || profile?.professional_title) && (
                                <p className="mt-4 text-lg font-semibold text-[#4D4D4D] sm:text-xl">
                                    {hero?.subtitle || profile?.professional_title}
                                </p>
                            )}
                        </div>

                        {/* Full-bleed giant marquee behind tilted #6670FF portrait frame */}
                        <div className="relative mt-10 flex items-center justify-center py-6">
                            <div
                                aria-hidden="true"
                                className="pointer-events-none absolute inset-x-0 overflow-hidden whitespace-nowrap select-none"
                            >
                                <div className="animate-cohesion-marquee text-[90px] font-black uppercase leading-none tracking-tight text-black/[0.06] sm:text-[145px]">
                                    <span className="mx-8">{marqueeText}</span>
                                    <span className="mx-8">{marqueeText}</span>
                                    <span className="mx-8">{marqueeText}</span>
                                    <span className="mx-8">{marqueeText}</span>
                                </div>
                            </div>

                            <motion.div
                                initial={{ opacity: 0, scale: 0.94, rotate: -3 }}
                                animate={{ opacity: 1, scale: 1, rotate: -2 }}
                                transition={{ duration: 0.5 }}
                                className="relative z-10 h-64 w-64 overflow-hidden rounded-[44px] border-[12px] border-[#F2F3FF] bg-[#6670FF] shadow-xl sm:h-72 sm:w-72"
                            >
                                {heroImage ? (
                                    <img
                                        src={`/${heroImage}`}
                                        alt={displayName}
                                        className="h-full w-full object-cover"
                                    />
                                ) : (
                                    <div className="flex h-full w-full flex-col items-center justify-center p-6 text-center text-white">
                                        <span
                                            className="text-6xl font-bold italic"
                                            style={{ fontFamily: 'var(--font-serif-accent)' }}
                                        >
                                            {displayName.charAt(0)}
                                        </span>
                                        <p className="mt-2 text-sm font-semibold text-white/90">{displayName}</p>
                                        <p className="text-xs text-white/75">{profile?.professional_title}</p>
                                    </div>
                                )}
                            </motion.div>
                        </div>

                        <div className="mx-auto mt-8 max-w-2xl px-4 text-center sm:px-6">
                            {(hero?.description || profile?.short_description) && (
                                <p className="text-base leading-relaxed text-[#4D4D4D] sm:text-lg">
                                    {hero?.description || profile?.short_description}
                                </p>
                            )}

                            {/* Halo-ringed pill CTAs */}
                            <div className="mt-8 flex flex-wrap items-center justify-center gap-4">
                                {hero?.primary_btn_label && hero?.primary_btn_url && (
                                    <a
                                        href={hero.primary_btn_url}
                                        className="inline-flex items-center gap-2 rounded-full border-[6px] border-[#F2F3FF] bg-[#F94706] px-7 py-3 text-sm font-bold text-white shadow-sm transition hover:brightness-105"
                                    >
                                        {hero.primary_btn_label}
                                    </a>
                                )}

                                {hero?.secondary_btn_label && hero?.secondary_btn_url && (
                                    <a
                                        href={hero.secondary_btn_url}
                                        className="inline-flex items-center gap-2 rounded-full border-[6px] border-[#F2F3FF] bg-white px-7 py-3 text-sm font-bold text-black shadow-sm transition hover:border-[#E5E7FF]"
                                    >
                                        {hero.secondary_btn_label}
                                    </a>
                                )}

                                {profile?.resume_pdf && (
                                    <a
                                        href={`/${profile.resume_pdf}`}
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        className="inline-flex items-center gap-2 rounded-full border-[6px] border-[#F2F3FF] bg-white px-6 py-3 text-sm font-bold text-[#1A1A1A] transition hover:text-[#F94706]"
                                    >
                                        <Download className="h-4 w-4" />
                                        Resume PDF
                                    </a>
                                )}
                            </div>

                            {hero?.show_social_links && socialLinks.length > 0 && (
                                <div className="mt-7 flex flex-wrap items-center justify-center gap-2.5">
                                    {socialLinks.map((link) => (
                                        <a
                                            key={link.id}
                                            href={link.url}
                                            target="_blank"
                                            rel="noopener noreferrer"
                                            className="inline-flex items-center gap-1.5 rounded-full border border-black/10 bg-[#FAFAFA] px-3.5 py-1.5 text-xs font-semibold text-[#4D4D4D] transition hover:border-[#6670FF] hover:text-[#6670FF]"
                                        >
                                            <DynamicIcon name={link.icon} className="h-3.5 w-3.5" />
                                            {link.platform_name}
                                        </a>
                                    ))}
                                </div>
                            )}

                            <div className="mt-10">
                                <ScrollDownStamp href={visibleSections[1] ? `#${visibleSections[1].key}` : '#about'} />
                            </div>
                        </div>
                    </section>
                );

            case 'about':
                if (!about || !about.is_visible) return null;
                return (
                    <section
                        id="about"
                        key="about"
                        ref={aboutSectionRef}
                        className="relative py-20 sm:py-28"
                    >
                        <div className="mx-auto max-w-4xl px-4 sm:px-6">
                            {/* Sticky heading that blurs as cards scroll past */}
                            <motion.div
                                style={{ filter: aboutBlur, opacity: aboutOpacity }}
                                className="sticky top-28 z-0 mb-12 text-center"
                            >
                                <h2 className="text-4xl font-extrabold tracking-tight text-black sm:text-5xl">
                                    {about.section_title}
                                </h2>
                            </motion.div>

                            {/* Tilted Halo Narrative Cards */}
                            <div className="relative z-10 space-y-8">
                                {aboutCards.map((card, idx) => (
                                    <motion.div
                                        key={idx}
                                        initial={{ opacity: 0, y: 24 }}
                                        whileInView={{ opacity: 1, y: 0 }}
                                        viewport={{ once: true, amount: 0.2 }}
                                        transition={{ duration: 0.45 }}
                                        style={{ rotate: idx % 2 === 0 ? '-1.2deg' : '1.2deg' }}
                                        className="rounded-[36px] border-[14px] border-[#F2F3FF] bg-white p-7 shadow-sm sm:p-10"
                                    >
                                        <p className="text-xl leading-relaxed text-[#4D4D4D] sm:text-2xl sm:leading-[1.4]">
                                            {card.body}
                                        </p>
                                    </motion.div>
                                ))}

                                {/* Dynamic Statistics */}
                                {about.statistics && about.statistics.length > 0 && (
                                    <div className="grid grid-cols-2 gap-4 pt-4 sm:grid-cols-4">
                                        {about.statistics.map((stat) => (
                                            <div
                                                key={stat.id}
                                                className="rounded-[28px] border-[10px] border-[#F2F3FF] bg-white p-5 text-center"
                                            >
                                                <div className="text-3xl font-black text-black">
                                                    {stat.value}
                                                    {stat.suffix && (
                                                        <span className="text-[#F94706]">{stat.suffix}</span>
                                                    )}
                                                </div>
                                                <p className="mt-1 text-xs font-semibold text-[#808080]">
                                                    {stat.label}
                                                </p>
                                            </div>
                                        ))}
                                    </div>
                                )}

                                {/* Dynamic Highlights */}
                                {about.highlights && about.highlights.length > 0 && (
                                    <div className="grid gap-5 pt-4 sm:grid-cols-3">
                                        {about.highlights.map((item) => (
                                            <div
                                                key={item.id}
                                                className="rounded-[28px] border-[10px] border-[#F2F3FF] bg-white p-6"
                                            >
                                                <span className="inline-flex h-10 w-10 items-center justify-center rounded-2xl bg-[#F2F3FF] text-[#6670FF]">
                                                    <DynamicIcon name={item.icon} className="h-5 w-5" />
                                                </span>
                                                <h3 className="mt-4 text-base font-bold text-black">
                                                    {item.title}
                                                </h3>
                                                {item.description && (
                                                    <p className="mt-1.5 text-sm leading-relaxed text-[#4D4D4D]">
                                                        {item.description}
                                                    </p>
                                                )}
                                            </div>
                                        ))}
                                    </div>
                                )}

                                {profile?.resume_pdf && (
                                    <div className="pt-4 text-center">
                                        <a
                                            href={`/${profile.resume_pdf}`}
                                            target="_blank"
                                            rel="noopener noreferrer"
                                            className="inline-flex items-center gap-2 rounded-full border-[6px] border-[#F2F3FF] bg-white px-7 py-3 text-sm font-bold text-black shadow-sm transition hover:text-[#F94706]"
                                        >
                                            Read My CV
                                        </a>
                                    </div>
                                )}
                            </div>
                        </div>
                    </section>
                );

            case 'skills':
                if (nonEmptySkillCats.length === 0) return null;
                return (
                    <section id="skills" key="skills" className="relative py-20 sm:py-28">
                        <div className="mx-auto max-w-5xl px-4 sm:px-6">
                            <div className="text-center">
                                <h2 className="text-3xl font-extrabold tracking-tight text-black sm:text-[42px]">
                                    My Stack
                                </h2>
                                <p className="mt-2 text-sm text-[#808080]">
                                    Click any card to flip and inspect details
                                </p>

                                <div className="mt-6 flex flex-wrap justify-center gap-2">
                                    <button
                                        type="button"
                                        onClick={() => setActiveSkillCat('all')}
                                        className={`rounded-full px-5 py-2 text-xs font-bold transition ${
                                            activeSkillCat === 'all'
                                                ? 'bg-[#F94706] text-white'
                                                : 'border border-black/10 bg-[#FAFAFA] text-[#4D4D4D] hover:text-black'
                                        }`}
                                    >
                                        All
                                    </button>
                                    {nonEmptySkillCats.map((cat) => (
                                        <button
                                            key={cat.id}
                                            type="button"
                                            onClick={() => setActiveSkillCat(cat.id)}
                                            className={`rounded-full px-5 py-2 text-xs font-bold transition ${
                                                activeSkillCat === cat.id
                                                    ? 'bg-[#F94706] text-white'
                                                    : 'border border-black/10 bg-[#FAFAFA] text-[#4D4D4D] hover:text-black'
                                            }`}
                                        >
                                            {cat.name}
                                        </button>
                                    ))}
                                </div>
                            </div>

                            <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
                                {displayedSkillCats.flatMap((category) =>
                                    category.skills.map((skill) => (
                                        <SkillFlipCard
                                            key={skill.id}
                                            skill={skill}
                                            categoryName={category.name}
                                        />
                                    ))
                                )}
                            </div>
                        </div>
                    </section>
                );

            case 'projects':
                if (projects.length === 0) return null;
                return (
                    <section id="projects" key="projects" className="py-20 sm:py-28">
                        <div className="mx-auto max-w-5xl px-4 sm:px-6">
                            <div className="text-center">
                                <h2 className="text-3xl font-extrabold tracking-tight text-black sm:text-[42px]">
                                    Projects
                                </h2>

                                {projectCategories.length > 0 && (
                                    <div className="mt-6 flex flex-wrap justify-center gap-2">
                                        <button
                                            type="button"
                                            onClick={() => setActiveProjCat('all')}
                                            className={`rounded-full px-5 py-2 text-xs font-bold transition ${
                                                activeProjCat === 'all'
                                                    ? 'bg-[#F94706] text-white'
                                                    : 'border border-black/10 bg-[#FAFAFA] text-[#4D4D4D] hover:text-black'
                                            }`}
                                        >
                                            All ({projects.length})
                                        </button>
                                        {projectCategories.map((cat) => (
                                            <button
                                                key={cat.id}
                                                type="button"
                                                onClick={() => setActiveProjCat(cat.id)}
                                                className={`rounded-full px-5 py-2 text-xs font-bold transition ${
                                                    activeProjCat === cat.id
                                                        ? 'bg-[#F94706] text-white'
                                                        : 'border border-black/10 bg-[#FAFAFA] text-[#4D4D4D] hover:text-black'
                                                }`}
                                            >
                                                {cat.name}
                                            </button>
                                        ))}
                                    </div>
                                )}
                            </div>

                            <div className="mt-12 grid gap-8 md:grid-cols-2">
                                {filteredProjects.map((project) => (
                                    <article
                                        key={project.id}
                                        onClick={() => {
                                            setSelectedProject(project);
                                            setGalleryIndex(0);
                                        }}
                                        className="group cursor-pointer"
                                    >
                                        <div className="overflow-hidden rounded-[36px] border-[14px] border-[#F2F3FF] bg-white shadow-sm transition group-hover:-translate-y-1 group-hover:border-[#E5E7FF]">
                                            <div className="relative aspect-[16/10] overflow-hidden rounded-[20px] bg-[#191B20]">
                                                {project.thumbnail ? (
                                                    <img
                                                        src={`/${project.thumbnail}`}
                                                        alt={project.title}
                                                        loading="lazy"
                                                        className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
                                                    />
                                                ) : (
                                                    <div className="flex h-full w-full items-center justify-center text-white/30">
                                                        <Layers className="h-10 w-10" />
                                                    </div>
                                                )}
                                                {project.is_featured && (
                                                    <span className="absolute left-3 top-3 inline-flex items-center gap-1 rounded-full bg-[#F94706] px-3 py-1 text-[11px] font-bold text-white">
                                                        <Star className="h-3 w-3 fill-current" />
                                                        Featured
                                                    </span>
                                                )}
                                            </div>
                                        </div>

                                        <div className="px-3 pt-4">
                                            <p className="text-xs font-semibold uppercase tracking-wider text-[#808080]">
                                                {project.category?.name || 'Project'}
                                            </p>
                                            <h3 className="mt-1 text-2xl font-bold text-black transition group-hover:text-[#F94706]">
                                                {project.title}
                                            </h3>
                                            <p className="mt-1.5 line-clamp-2 text-sm text-[#4D4D4D]">
                                                {project.short_description}
                                            </p>
                                        </div>
                                    </article>
                                ))}
                            </div>
                        </div>
                    </section>
                );

            case 'experience':
                if (experiences.length === 0) return null;
                return (
                    <section id="experience" key="experience" className="py-20 sm:py-28">
                        <div className="mx-auto max-w-5xl px-4 sm:px-6">
                            <h2 className="mb-14 text-center text-3xl font-extrabold tracking-tight text-black sm:text-[42px]">
                                Experience
                            </h2>

                            <div className="space-y-16">
                                {experiences.map((exp, idx) => (
                                    <div
                                        key={exp.id}
                                        className="grid gap-8 border-b border-black/10 pb-14 last:border-b-0 lg:grid-cols-12"
                                    >
                                        {/* Sticky Left Numeral + Role */}
                                        <div className="lg:col-span-5">
                                            <div className="lg:sticky lg:top-28">
                                                <div className="relative">
                                                    <span
                                                        aria-hidden="true"
                                                        className="block text-[96px] font-black leading-none text-black/[0.06] select-none"
                                                    >
                                                        {String(idx + 1).padStart(2, '0')}
                                                    </span>
                                                    <div className="-mt-10 pl-1">
                                                        <div className="flex items-center gap-3">
                                                            {exp.company_logo ? (
                                                                <img
                                                                    src={`/${exp.company_logo}`}
                                                                    alt={exp.company_name}
                                                                    className="h-10 w-10 rounded-xl border border-black/10 bg-white object-contain p-1"
                                                                />
                                                            ) : (
                                                                <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#F2F3FF] text-[#6670FF]">
                                                                    <Briefcase className="h-5 w-5" />
                                                                </span>
                                                            )}
                                                            <div>
                                                                <h3 className="text-2xl font-bold text-black">
                                                                    {exp.job_title}
                                                                </h3>
                                                                <p className="text-sm font-semibold text-[#6670FF]">
                                                                    {exp.company_name}
                                                                </p>
                                                            </div>
                                                        </div>
                                                        <p className="mt-3 inline-flex items-center gap-1.5 text-xs font-semibold text-[#808080]">
                                                            <Calendar className="h-3.5 w-3.5" />
                                                            {formatMonthYear(exp.start_date)} —{' '}
                                                            {exp.is_current ? 'Present' : formatMonthYear(exp.end_date)}
                                                            {exp.employment_type ? ` · ${exp.employment_type}` : ''}
                                                        </p>
                                                    </div>
                                                </div>
                                            </div>
                                        </div>

                                        {/* Scrolling Details */}
                                        <div className="space-y-5 lg:col-span-7">
                                            {exp.description && (
                                                <p className="text-lg leading-relaxed text-[#4D4D4D] sm:text-xl">
                                                    {exp.description}
                                                </p>
                                            )}

                                            {exp.responsibilities.length > 0 && (
                                                <ul className="space-y-2.5 text-base text-[#4D4D4D]">
                                                    {exp.responsibilities.map((r) => (
                                                        <li key={r.id} className="flex items-start gap-2.5">
                                                            <span className="mt-2 h-2 w-2 shrink-0 rounded-full bg-[#F94706]" />
                                                            <span>{r.responsibility}</span>
                                                        </li>
                                                    ))}
                                                </ul>
                                            )}

                                            {exp.technologies.length > 0 && (
                                                <div className="flex flex-wrap gap-2 pt-2">
                                                    {exp.technologies.map((tech) => (
                                                        <span
                                                            key={tech.id}
                                                            className="rounded-full bg-[#F2F3FF] px-3 py-1 text-xs font-semibold text-[#1A1A1A]"
                                                        >
                                                            {tech.name}
                                                        </span>
                                                    ))}
                                                </div>
                                            )}

                                            <div className="pt-2">
                                                <ClayPill className="h-9 w-9 opacity-80" />
                                            </div>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </div>
                    </section>
                );

            case 'education':
                if (education.length === 0 && certifications.length === 0) return null;
                return (
                    <section id="education" key="education" className="py-20 sm:py-28">
                        <div className="mx-auto max-w-5xl px-4 sm:px-6">
                            <h2 className="mb-12 text-center text-3xl font-extrabold tracking-tight text-black sm:text-[42px]">
                                Education &amp; Credentials
                            </h2>

                            <div className="grid gap-8 lg:grid-cols-2">
                                {education.length > 0 && (
                                    <div className="space-y-5">
                                        <h3 className="flex items-center gap-2 text-lg font-bold text-black">
                                            <GraduationCap className="h-5 w-5 text-[#6670FF]" />
                                            Education
                                        </h3>
                                        {education.map((edu) => (
                                            <div
                                                key={edu.id}
                                                className="rounded-[28px] border-[10px] border-[#F2F3FF] bg-white p-6"
                                            >
                                                <div className="flex flex-wrap items-center justify-between gap-2">
                                                    <h4 className="text-lg font-bold text-black">
                                                        {edu.qualification}
                                                    </h4>
                                                    <span className="text-xs font-bold text-[#6670FF]">
                                                        {edu.start_year} — {edu.completion_year || 'Present'}
                                                    </span>
                                                </div>
                                                <p className="mt-1 text-sm text-[#4D4D4D]">
                                                    {edu.institution_name}
                                                    {edu.field_of_study ? ` · ${edu.field_of_study}` : ''}
                                                </p>
                                                {edu.grade && (
                                                    <span className="mt-2 inline-block rounded-full bg-[#FAFAFA] px-3 py-0.5 text-xs font-semibold text-black ring-1 ring-black/10">
                                                        {edu.grade}
                                                    </span>
                                                )}
                                                {edu.description && (
                                                    <p className="mt-3 text-sm text-[#4D4D4D]">{edu.description}</p>
                                                )}
                                            </div>
                                        ))}
                                    </div>
                                )}

                                {certifications.length > 0 && (
                                    <div className="space-y-5">
                                        <h3 className="flex items-center gap-2 text-lg font-bold text-black">
                                            <Award className="h-5 w-5 text-[#F94706]" />
                                            Certifications
                                        </h3>
                                        {certifications.map((cert) => (
                                            <div
                                                key={cert.id}
                                                className="rounded-[28px] border-[10px] border-[#F2F3FF] bg-white p-6"
                                            >
                                                <h4 className="text-lg font-bold text-black">{cert.name}</h4>
                                                <p className="mt-0.5 text-sm font-semibold text-[#6670FF]">
                                                    {cert.issuing_organization}
                                                </p>
                                                {cert.issue_date && (
                                                    <p className="mt-1 text-xs text-[#808080]">
                                                        Issued {cert.issue_date}
                                                    </p>
                                                )}
                                                {cert.description && (
                                                    <p className="mt-3 text-sm text-[#4D4D4D]">{cert.description}</p>
                                                )}
                                                {(cert.credential_url || cert.certificate_file) && (
                                                    <div className="mt-4 flex flex-wrap gap-2">
                                                        {cert.credential_url && (
                                                            <a
                                                                href={cert.credential_url}
                                                                target="_blank"
                                                                rel="noopener noreferrer"
                                                                className="inline-flex items-center gap-1.5 rounded-full bg-[#F2F3FF] px-3.5 py-1.5 text-xs font-bold text-[#6670FF] hover:bg-[#6670FF] hover:text-white"
                                                            >
                                                                <ExternalLink className="h-3.5 w-3.5" />
                                                                Verify
                                                            </a>
                                                        )}
                                                        {cert.certificate_file && (
                                                            <a
                                                                href={`/${cert.certificate_file}`}
                                                                target="_blank"
                                                                rel="noopener noreferrer"
                                                                className="inline-flex items-center gap-1.5 rounded-full border border-black/10 px-3.5 py-1.5 text-xs font-semibold text-[#4D4D4D] hover:text-black"
                                                            >
                                                                <FileText className="h-3.5 w-3.5" />
                                                                Certificate
                                                            </a>
                                                        )}
                                                    </div>
                                                )}
                                            </div>
                                        ))}
                                    </div>
                                )}
                            </div>
                        </div>
                    </section>
                );

            case 'contact':
                return (
                    <section id="contact" key="contact" className="py-20 sm:py-28">
                        <div className="mx-auto max-w-5xl px-4 sm:px-6">
                            <div className="grid gap-12 lg:grid-cols-12">
                                <div className="lg:col-span-5">
                                    <h2 className="text-3xl font-extrabold tracking-tight text-black sm:text-[42px]">
                                        {settings.contact_heading || "Let's Work Together!"}
                                    </h2>
                                    {settings.contact_description && (
                                        <p className="mt-4 text-base leading-relaxed text-[#4D4D4D]">
                                            {settings.contact_description}
                                        </p>
                                    )}

                                    <div className="mt-8 space-y-3">
                                        {contactEmail && (
                                            <a
                                                href={`mailto:${contactEmail}`}
                                                className="flex items-center gap-3 rounded-2xl border border-black/10 bg-[#FAFAFA] p-4 transition hover:border-[#6670FF]"
                                            >
                                                <Mail className="h-5 w-5 text-[#F94706]" />
                                                <span className="text-sm font-semibold text-black">
                                                    {contactEmail}
                                                </span>
                                            </a>
                                        )}
                                        {profile?.phone_number && (
                                            <a
                                                href={`tel:${profile.phone_number}`}
                                                className="flex items-center gap-3 rounded-2xl border border-black/10 bg-[#FAFAFA] p-4 transition hover:border-[#6670FF]"
                                            >
                                                <Phone className="h-5 w-5 text-[#6670FF]" />
                                                <span className="text-sm font-semibold text-black">
                                                    {profile.phone_number}
                                                </span>
                                            </a>
                                        )}
                                        {profile?.location && (
                                            <div className="flex items-center gap-3 rounded-2xl border border-black/10 bg-[#FAFAFA] p-4">
                                                <MapPin className="h-5 w-5 text-[#6670FF]" />
                                                <span className="text-sm font-semibold text-black">
                                                    {profile.location}
                                                </span>
                                            </div>
                                        )}
                                    </div>
                                </div>

                                <div className="lg:col-span-7">
                                    <form
                                        onSubmit={(e) => {
                                            e.preventDefault();
                                            contactForm.post(contactAction, {
                                                preserveScroll: true,
                                                onSuccess: () => contactForm.reset(),
                                            });
                                        }}
                                        className="rounded-[36px] border-[14px] border-[#F2F3FF] bg-white p-6 shadow-sm sm:p-8"
                                    >
                                        {(flash?.success || contactForm.wasSuccessful) && (
                                            <div className="mb-5 flex items-center gap-2 rounded-2xl bg-emerald-50 p-4 text-sm font-medium text-emerald-700">
                                                <CheckCircle2 className="h-5 w-5 shrink-0" />
                                                <span>{flash?.success || 'Message sent successfully!'}</span>
                                            </div>
                                        )}

                                        <div className="hidden" aria-hidden="true">
                                            <input
                                                type="text"
                                                tabIndex={-1}
                                                autoComplete="off"
                                                value={contactForm.data.website}
                                                onChange={(e) => contactForm.setData('website', e.target.value)}
                                            />
                                        </div>

                                        <div className="grid gap-4 sm:grid-cols-2">
                                            <div>
                                                <label className="mb-1.5 block text-xs font-bold uppercase tracking-wider text-[#4D4D4D]">
                                                    Name
                                                </label>
                                                <input
                                                    type="text"
                                                    required
                                                    value={contactForm.data.name}
                                                    onChange={(e) => contactForm.setData('name', e.target.value)}
                                                    className="w-full rounded-2xl border border-black/10 bg-[#FAFAFA] px-4 py-3 text-sm text-black focus:border-[#6670FF] focus:bg-white focus:outline-none"
                                                />
                                                {contactForm.errors.name && (
                                                    <p className="mt-1 text-xs text-red-600">
                                                        {contactForm.errors.name}
                                                    </p>
                                                )}
                                            </div>

                                            <div>
                                                <label className="mb-1.5 block text-xs font-bold uppercase tracking-wider text-[#4D4D4D]">
                                                    Email
                                                </label>
                                                <input
                                                    type="email"
                                                    required
                                                    value={contactForm.data.email}
                                                    onChange={(e) => contactForm.setData('email', e.target.value)}
                                                    className="w-full rounded-2xl border border-black/10 bg-[#FAFAFA] px-4 py-3 text-sm text-black focus:border-[#6670FF] focus:bg-white focus:outline-none"
                                                />
                                                {contactForm.errors.email && (
                                                    <p className="mt-1 text-xs text-red-600">
                                                        {contactForm.errors.email}
                                                    </p>
                                                )}
                                            </div>
                                        </div>

                                        <div className="mt-4">
                                            <label className="mb-1.5 block text-xs font-bold uppercase tracking-wider text-[#4D4D4D]">
                                                Subject
                                            </label>
                                            <input
                                                type="text"
                                                required
                                                value={contactForm.data.subject}
                                                onChange={(e) => contactForm.setData('subject', e.target.value)}
                                                className="w-full rounded-2xl border border-black/10 bg-[#FAFAFA] px-4 py-3 text-sm text-black focus:border-[#6670FF] focus:bg-white focus:outline-none"
                                            />
                                            {contactForm.errors.subject && (
                                                <p className="mt-1 text-xs text-red-600">
                                                    {contactForm.errors.subject}
                                                </p>
                                            )}
                                        </div>

                                        <div className="mt-4">
                                            <label className="mb-1.5 block text-xs font-bold uppercase tracking-wider text-[#4D4D4D]">
                                                Message
                                            </label>
                                            <textarea
                                                rows={4}
                                                required
                                                value={contactForm.data.message}
                                                onChange={(e) => contactForm.setData('message', e.target.value)}
                                                className="w-full rounded-2xl border border-black/10 bg-[#FAFAFA] px-4 py-3 text-sm text-black focus:border-[#6670FF] focus:bg-white focus:outline-none"
                                            />
                                            {contactForm.errors.message && (
                                                <p className="mt-1 text-xs text-red-600">
                                                    {contactForm.errors.message}
                                                </p>
                                            )}
                                        </div>

                                        <button
                                            type="submit"
                                            disabled={contactForm.processing}
                                            className="mt-6 inline-flex items-center gap-2 rounded-full border-[6px] border-[#F2F3FF] bg-[#F94706] px-7 py-3 text-sm font-bold text-white transition hover:brightness-105 disabled:opacity-60"
                                        >
                                            <Send className="h-4 w-4" />
                                            {contactForm.processing ? 'Sending...' : 'Send Message'}
                                        </button>
                                    </form>
                                </div>
                            </div>
                        </div>
                    </section>
                );

            default:
                return null;
        }
    };

    return (
        <div
            className="min-h-screen bg-white text-[#1A1A1A]"
            style={{ fontFamily: 'var(--font-public)' }}
        >
            <Head title={settings.seo_title || settings.website_title} />

            {/* Top soft frosted mask + Centered Floating Pill Navbar */}
            <div className="no-print pointer-events-none fixed inset-x-0 top-0 z-40 h-20 bg-gradient-to-b from-white/95 via-white/70 to-transparent backdrop-blur-[2px]" />

            <header className="no-print fixed inset-x-0 top-4 z-50 flex justify-center px-4">
                <nav
                    aria-label="Primary Navigation"
                    className="hidden items-center gap-1 rounded-full border border-black/5 bg-white/95 p-1.5 shadow-[0_8px_30px_rgba(102,112,255,0.14)] backdrop-blur-md md:flex"
                >
                    {visibleSections.map((item) => {
                        const active = activeSection === item.key;
                        return (
                            <a
                                key={item.key}
                                href={`#${item.key}`}
                                className={`rounded-full px-4 py-1.5 text-sm font-semibold transition ${
                                    active
                                        ? 'bg-[#F94706] text-white'
                                        : 'text-[#4D4D4D] hover:text-black'
                                }`}
                            >
                                {item.label}
                            </a>
                        );
                    })}
                </nav>

                {/* Mobile Floating Pill Trigger */}
                <div className="flex w-full max-w-md items-center justify-between rounded-full border border-black/5 bg-white/95 px-4 py-2 shadow-[0_8px_30px_rgba(102,112,255,0.14)] md:hidden">
                    <span className="truncate text-sm font-bold text-black">
                        {settings.website_title}
                    </span>
                    <button
                        type="button"
                        aria-label={mobileOpen ? 'Close menu' : 'Open menu'}
                        onClick={() => setMobileOpen((p) => !p)}
                        className="rounded-full bg-[#F2F3FF] p-2 text-[#1A1A1A]"
                    >
                        {mobileOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
                    </button>
                </div>
            </header>

            {mobileOpen && (
                <div className="fixed inset-x-4 top-20 z-50 rounded-3xl border-[10px] border-[#F2F3FF] bg-white p-4 shadow-xl md:hidden">
                    <div className="flex flex-col gap-1.5">
                        {visibleSections.map((item) => (
                            <a
                                key={item.key}
                                href={`#${item.key}`}
                                onClick={() => setMobileOpen(false)}
                                className={`rounded-2xl px-4 py-2.5 text-sm font-bold ${
                                    activeSection === item.key
                                        ? 'bg-[#F94706] text-white'
                                        : 'text-[#4D4D4D] hover:bg-[#FAFAFA]'
                                }`}
                            >
                                {item.label}
                            </a>
                        ))}
                    </div>
                </div>
            )}

            <main>
                {settings.section_config.map((section) =>
                    section.visible ? renderSection(section.key) : null
                )}
            </main>

            {/* Cohesion Editorial Footer + Cropped Giant Wordmark */}
            <footer className="overflow-hidden border-t border-black/10 bg-white pt-16">
                <div className="mx-auto max-w-5xl px-4 sm:px-6">
                    <div className="grid gap-10 md:grid-cols-12 md:items-start">
                        <div className="md:col-span-4">
                            <h3 className="text-xl font-extrabold text-black">{settings.website_title}</h3>
                            {(settings.footer_text || profile?.short_description) && (
                                <p className="mt-3 text-sm leading-relaxed text-[#4D4D4D]">
                                    {settings.footer_text || profile?.short_description}
                                </p>
                            )}
                        </div>

                        <div className="md:col-span-2">
                            <p className="text-xs font-bold uppercase tracking-wider text-[#808080]">
                                Navigation
                            </p>
                            <ul className="mt-3 space-y-2 text-sm font-semibold text-[#4D4D4D]">
                                {visibleSections.map((s) => (
                                    <li key={s.key}>
                                        <a href={`#${s.key}`} className="hover:text-[#F94706]">
                                            {s.label}
                                        </a>
                                    </li>
                                ))}
                            </ul>
                        </div>

                        <div className="md:col-span-2">
                            <p className="text-xs font-bold uppercase tracking-wider text-[#808080]">
                                Social
                            </p>
                            <ul className="mt-3 space-y-2 text-sm font-semibold text-[#4D4D4D]">
                                {socialLinks.map((link) => (
                                    <li key={link.id}>
                                        <a
                                            href={link.url}
                                            target="_blank"
                                            rel="noopener noreferrer"
                                            className="hover:text-[#6670FF]"
                                        >
                                            {link.platform_name}
                                        </a>
                                    </li>
                                ))}
                            </ul>
                        </div>

                        <div className="flex md:col-span-4 md:justify-end">
                            <QrCodeCard
                                url={settings.qr_destination_url}
                                label="Scan portfolio link"
                                compact
                                variant="light"
                            />
                        </div>
                    </div>

                    <div className="mt-12 flex flex-wrap items-center justify-between gap-4 border-t border-black/10 pt-6 text-xs font-medium text-[#808080]">
                        <span>{settings.copyright_text}</span>
                        <span>{profile?.display_name}</span>
                    </div>
                </div>

                {/* Massive edge-to-edge cropped uppercase wordmark */}
                <div
                    aria-hidden="true"
                    className="mt-6 overflow-hidden whitespace-nowrap text-center text-[15vw] font-black uppercase leading-[0.8] tracking-tighter text-black select-none"
                >
                    {settings.website_title || displayName}
                </div>
            </footer>

            {/* Light Project Details Modal */}
            {selectedProject && (
                <div
                    role="dialog"
                    aria-modal="true"
                    className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4 backdrop-blur-sm"
                    onClick={() => setSelectedProject(null)}
                >
                    <div
                        className="relative max-h-[90vh] w-full max-w-3xl overflow-y-auto rounded-[36px] border-[14px] border-[#F2F3FF] bg-white p-6 shadow-2xl sm:p-8"
                        onClick={(e) => e.stopPropagation()}
                    >
                        <button
                            type="button"
                            aria-label="Close project details"
                            onClick={() => setSelectedProject(null)}
                            className="absolute right-5 top-5 rounded-full bg-[#F2F3FF] p-2 text-[#1A1A1A] hover:bg-[#F94706] hover:text-white"
                        >
                            <X className="h-5 w-5" />
                        </button>

                        <p className="text-xs font-bold uppercase tracking-wider text-[#6670FF]">
                            {selectedProject.category?.name || 'Project'}
                        </p>
                        <h3 className="mt-1 pr-10 text-2xl font-extrabold text-black sm:text-3xl">
                            {selectedProject.title}
                        </h3>

                        {selectedImages.length > 0 && (
                            <div className="mt-6">
                                <div className="relative aspect-[16/9] overflow-hidden rounded-2xl bg-[#191B20]">
                                    <img
                                        src={`/${selectedImages[galleryIndex]?.image_path}`}
                                        alt={selectedImages[galleryIndex]?.caption || selectedProject.title}
                                        className="h-full w-full object-contain"
                                    />
                                    {selectedImages.length > 1 && (
                                        <>
                                            <button
                                                type="button"
                                                aria-label="Previous image"
                                                onClick={() =>
                                                    setGalleryIndex((i) => (i - 1 + selectedImages.length) % selectedImages.length)
                                                }
                                                className="absolute left-3 top-1/2 -translate-y-1/2 rounded-full bg-white/90 p-2 text-black shadow"
                                            >
                                                <ChevronLeft className="h-4 w-4" />
                                            </button>
                                            <button
                                                type="button"
                                                aria-label="Next image"
                                                onClick={() =>
                                                    setGalleryIndex((i) => (i + 1) % selectedImages.length)
                                                }
                                                className="absolute right-3 top-1/2 -translate-y-1/2 rounded-full bg-white/90 p-2 text-black shadow"
                                            >
                                                <ChevronRight className="h-4 w-4" />
                                            </button>
                                        </>
                                    )}
                                </div>
                            </div>
                        )}

                        <p className="mt-6 text-base font-semibold text-black">
                            {selectedProject.short_description}
                        </p>
                        {selectedProject.detailed_description && (
                            <div className="mt-3 whitespace-pre-line text-sm leading-relaxed text-[#4D4D4D]">
                                {selectedProject.detailed_description}
                            </div>
                        )}

                        {selectedProject.technologies.length > 0 && (
                            <div className="mt-5 flex flex-wrap gap-2">
                                {selectedProject.technologies.map((tech) => (
                                    <span
                                        key={tech.id}
                                        className="rounded-full bg-[#F2F3FF] px-3 py-1 text-xs font-semibold text-[#1A1A1A]"
                                    >
                                        {tech.name}
                                    </span>
                                ))}
                            </div>
                        )}

                        <div className="mt-7 flex flex-wrap gap-3 border-t border-black/10 pt-5">
                            {selectedProject.live_url && (
                                <a
                                    href={selectedProject.live_url}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="inline-flex items-center gap-2 rounded-full bg-[#F94706] px-6 py-2.5 text-sm font-bold text-white"
                                >
                                    <ExternalLink className="h-4 w-4" />
                                    Live Demo
                                </a>
                            )}
                            {selectedProject.github_url && (
                                <a
                                    href={selectedProject.github_url}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="inline-flex items-center gap-2 rounded-full border border-black/15 px-6 py-2.5 text-sm font-bold text-black hover:border-[#6670FF]"
                                >
                                    <GithubIcon className="h-4 w-4" />
                                    Source Code
                                </a>
                            )}
                        </div>
                    </div>
                </div>
            )}

            {showBackToTop && (
                <button
                    type="button"
                    aria-label="Back to top"
                    onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
                    className="no-print fixed bottom-6 right-6 z-30 flex h-12 w-12 items-center justify-center rounded-full border-[5px] border-[#F2F3FF] bg-white text-black shadow-lg transition hover:bg-[#F94706] hover:text-white"
                >
                    <ArrowUp className="h-5 w-5" />
                </button>
            )}
        </div>
    );
};
