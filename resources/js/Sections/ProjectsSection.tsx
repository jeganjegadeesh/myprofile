import React, { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { ChevronLeft, ChevronRight, ExternalLink, Layers, Star, X } from 'lucide-react';
import { GithubIcon } from '@/Components/DynamicIcon';
import type { Project, ProjectCategory } from '@/Types/portfolio';

interface ProjectsSectionProps {
    projects: Project[];
    categories: ProjectCategory[];
}

export const ProjectsSection: React.FC<ProjectsSectionProps> = ({ projects, categories }) => {
    const [activeCategoryId, setActiveCategoryId] = useState<number | 'all'>('all');
    const [selectedProject, setSelectedProject] = useState<Project | null>(null);
    const [galleryIndex, setGalleryIndex] = useState(0);

    useEffect(() => {
        const handleKey = (e: KeyboardEvent) => {
            if (e.key === 'Escape') {
                setSelectedProject(null);
            }
        };
        if (selectedProject) {
            window.addEventListener('keydown', handleKey);
            document.body.style.overflow = 'hidden';
        }
        return () => {
            window.removeEventListener('keydown', handleKey);
            document.body.style.overflow = '';
        };
    }, [selectedProject]);

    if (projects.length === 0) return null;

    const featuredProjects = projects.filter((p) => p.is_featured);
    const filteredProjects =
        activeCategoryId === 'all'
            ? projects
            : projects.filter((p) => p.project_category_id === activeCategoryId);

    const openProject = (project: Project) => {
        setSelectedProject(project);
        setGalleryIndex(0);
    };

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

    return (
        <section id="projects" className="border-b border-[#303238]/60 py-20 sm:py-24">
            <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
                <div>
                    <p className="font-mono text-xs font-medium uppercase tracking-widest text-[var(--accent)]">
                        Selected Work
                    </p>
                    <h2 className="mt-2 text-3xl font-bold tracking-tight text-white sm:text-4xl">
                        Projects
                    </h2>
                </div>

                {/* Featured Projects Spotlight */}
                {featuredProjects.length > 0 && (
                    <div className="mt-10">
                        <div className="mb-4 flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-[var(--accent)]">
                            <Star className="h-4 w-4 fill-current" />
                            <span>Featured Projects</span>
                        </div>

                        <div className="grid gap-6 lg:grid-cols-2">
                            {featuredProjects.map((project, idx) => (
                                <motion.article
                                    key={`featured-${project.id}`}
                                    initial={{ opacity: 0, y: 18 }}
                                    whileInView={{ opacity: 1, y: 0 }}
                                    viewport={{ once: true, amount: 0.15 }}
                                    transition={{ duration: 0.4, delay: idx * 0.06 }}
                                    onClick={() => openProject(project)}
                                    className="group cursor-pointer overflow-hidden rounded-2xl border border-[#303238] bg-[#191B20] transition hover:-translate-y-1 hover:border-[var(--accent)]"
                                >
                                    <div className="relative aspect-[16/9] overflow-hidden border-b border-[#303238] bg-[#101114]">
                                        {project.thumbnail ? (
                                            <img
                                                src={`/${project.thumbnail}`}
                                                alt={project.title}
                                                loading="lazy"
                                                className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
                                            />
                                        ) : (
                                            <div className="flex h-full w-full items-center justify-center text-[#303238]">
                                                <Layers className="h-12 w-12" />
                                            </div>
                                        )}
                                        <span
                                            className="absolute left-3 top-3 inline-flex items-center gap-1 rounded-full px-3 py-1 text-[11px] font-bold"
                                            style={{ backgroundColor: 'var(--accent)', color: 'var(--accent-fg)' }}
                                        >
                                            <Star className="h-3 w-3 fill-current" />
                                            Featured
                                        </span>
                                    </div>

                                    <div className="p-6">
                                        <div className="flex items-start justify-between gap-4">
                                            <div>
                                                {project.category && (
                                                    <span className="font-mono text-[11px] uppercase tracking-wider text-[var(--accent)]">
                                                        {project.category.name}
                                                    </span>
                                                )}
                                                <h3 className="mt-1 text-xl font-bold text-white transition group-hover:text-[var(--accent)]">
                                                    {project.title}
                                                </h3>
                                            </div>
                                        </div>

                                        <p className="mt-2.5 line-clamp-2 text-sm leading-relaxed text-[#B7BAC2]">
                                            {project.short_description}
                                        </p>

                                        {project.technologies.length > 0 && (
                                            <div className="mt-4 flex flex-wrap gap-2">
                                                {project.technologies.slice(0, 5).map((tech) => (
                                                    <span
                                                        key={tech.id}
                                                        className="rounded-lg border border-[#303238] bg-[#101114] px-2.5 py-1 text-xs font-medium text-[#B7BAC2]"
                                                    >
                                                        {tech.name}
                                                    </span>
                                                ))}
                                            </div>
                                        )}
                                    </div>
                                </motion.article>
                            ))}
                        </div>
                    </div>
                )}

                {/* All Projects + Category Filtering */}
                <div className="mt-14">
                    <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
                        <h3 className="text-lg font-semibold text-white">All Projects</h3>
                        {categories.length > 0 && (
                            <div className="flex flex-wrap gap-2">
                                <button
                                    type="button"
                                    onClick={() => setActiveCategoryId('all')}
                                    className={`rounded-xl px-3.5 py-1.5 text-xs font-semibold transition ${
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
                                    All ({projects.length})
                                </button>
                                {categories.map((cat) => (
                                    <button
                                        key={cat.id}
                                        type="button"
                                        onClick={() => setActiveCategoryId(cat.id)}
                                        className={`rounded-xl px-3.5 py-1.5 text-xs font-semibold transition ${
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
                        )}
                    </div>

                    <div className="mt-6 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
                        {filteredProjects.map((project, idx) => (
                            <motion.article
                                key={project.id}
                                initial={{ opacity: 0, y: 16 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true, amount: 0.12 }}
                                transition={{ duration: 0.35, delay: idx * 0.04 }}
                                onClick={() => openProject(project)}
                                className="group flex cursor-pointer flex-col overflow-hidden rounded-2xl border border-[#303238] bg-[#191B20] transition hover:-translate-y-1 hover:border-[var(--accent)]"
                            >
                                <div className="aspect-[16/10] overflow-hidden border-b border-[#303238] bg-[#101114]">
                                    {project.thumbnail ? (
                                        <img
                                            src={`/${project.thumbnail}`}
                                            alt={project.title}
                                            loading="lazy"
                                            className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
                                        />
                                    ) : (
                                        <div className="flex h-full w-full items-center justify-center text-[#303238]">
                                            <Layers className="h-10 w-10" />
                                        </div>
                                    )}
                                </div>

                                <div className="flex flex-1 flex-col p-5">
                                    {project.category && (
                                        <span className="font-mono text-[11px] uppercase tracking-wider text-[var(--accent)]">
                                            {project.category.name}
                                        </span>
                                    )}
                                    <h4 className="mt-1 text-lg font-bold text-white transition group-hover:text-[var(--accent)]">
                                        {project.title}
                                    </h4>
                                    <p className="mt-2 line-clamp-2 flex-1 text-sm text-[#B7BAC2]">
                                        {project.short_description}
                                    </p>

                                    <div className="mt-4 flex flex-wrap gap-1.5">
                                        {project.technologies.slice(0, 4).map((tech) => (
                                            <span
                                                key={tech.id}
                                                className="rounded-md border border-[#303238] bg-[#101114] px-2 py-0.5 text-[11px] text-[#B7BAC2]"
                                            >
                                                {tech.name}
                                            </span>
                                        ))}
                                    </div>

                                    <div className="mt-4 flex items-center justify-between border-t border-[#303238] pt-3.5 text-xs font-medium text-[#B7BAC2]">
                                        <span className="text-[var(--accent)] group-hover:underline">
                                            View details →
                                        </span>
                                        <div
                                            className="flex items-center gap-3"
                                            onClick={(e) => e.stopPropagation()}
                                        >
                                            {project.github_url && (
                                                <a
                                                    href={project.github_url}
                                                    target="_blank"
                                                    rel="noopener noreferrer"
                                                    aria-label={`${project.title} GitHub repository`}
                                                    className="hover:text-white"
                                                >
                                                    <GithubIcon className="h-4 w-4" />
                                                </a>
                                            )}
                                            {project.live_url && (
                                                <a
                                                    href={project.live_url}
                                                    target="_blank"
                                                    rel="noopener noreferrer"
                                                    aria-label={`${project.title} live demo`}
                                                    className="hover:text-white"
                                                >
                                                    <ExternalLink className="h-4 w-4" />
                                                </a>
                                            )}
                                        </div>
                                    </div>
                                </div>
                            </motion.article>
                        ))}
                    </div>
                </div>
            </div>

            {/* Project Details Modal */}
            {selectedProject && (
                <div
                    role="dialog"
                    aria-modal="true"
                    aria-labelledby="project-modal-title"
                    className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-4 backdrop-blur-sm"
                    onClick={() => setSelectedProject(null)}
                >
                    <div
                        className="relative max-h-[90vh] w-full max-w-3xl overflow-y-auto rounded-3xl border border-[#303238] bg-[#191B20] p-6 shadow-2xl sm:p-8"
                        onClick={(e) => e.stopPropagation()}
                    >
                        <button
                            type="button"
                            aria-label="Close project details"
                            onClick={() => setSelectedProject(null)}
                            className="absolute right-5 top-5 rounded-xl border border-[#303238] bg-[#101114] p-2 text-[#B7BAC2] transition hover:border-[var(--accent)] hover:text-white"
                        >
                            <X className="h-5 w-5" />
                        </button>

                        {selectedProject.category && (
                            <p className="font-mono text-xs uppercase tracking-wider text-[var(--accent)]">
                                {selectedProject.category.name}
                            </p>
                        )}
                        <h3 id="project-modal-title" className="mt-1 pr-10 text-2xl font-bold text-white sm:text-3xl">
                            {selectedProject.title}
                        </h3>

                        {selectedImages.length > 0 && (
                            <div className="mt-6">
                                <div className="relative aspect-[16/9] overflow-hidden rounded-2xl border border-[#303238] bg-[#101114]">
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
                                                className="absolute left-3 top-1/2 -translate-y-1/2 rounded-full border border-[#303238] bg-[#101114]/90 p-2 text-white hover:border-[var(--accent)]"
                                            >
                                                <ChevronLeft className="h-4 w-4" />
                                            </button>
                                            <button
                                                type="button"
                                                aria-label="Next image"
                                                onClick={() =>
                                                    setGalleryIndex((i) => (i + 1) % selectedImages.length)
                                                }
                                                className="absolute right-3 top-1/2 -translate-y-1/2 rounded-full border border-[#303238] bg-[#101114]/90 p-2 text-white hover:border-[var(--accent)]"
                                            >
                                                <ChevronRight className="h-4 w-4" />
                                            </button>
                                        </>
                                    )}
                                </div>

                                {selectedImages.length > 1 && (
                                    <div className="mt-3 flex gap-2 overflow-x-auto pb-1">
                                        {selectedImages.map((img, i) => (
                                            <button
                                                key={`${img.id}-${i}`}
                                                type="button"
                                                onClick={() => setGalleryIndex(i)}
                                                className={`h-14 w-24 shrink-0 overflow-hidden rounded-lg border transition ${
                                                    i === galleryIndex
                                                        ? 'border-[var(--accent)]'
                                                        : 'border-[#303238] opacity-60 hover:opacity-100'
                                                }`}
                                            >
                                                <img
                                                    src={`/${img.image_path}`}
                                                    alt=""
                                                    className="h-full w-full object-cover"
                                                />
                                            </button>
                                        ))}
                                    </div>
                                )}
                            </div>
                        )}

                        <p className="mt-6 text-base font-medium text-white">
                            {selectedProject.short_description}
                        </p>

                        {selectedProject.detailed_description && (
                            <div className="mt-4 whitespace-pre-line text-sm leading-relaxed text-[#B7BAC2]">
                                {selectedProject.detailed_description}
                            </div>
                        )}

                        {selectedProject.technologies.length > 0 && (
                            <div className="mt-6">
                                <p className="mb-2 text-xs font-semibold uppercase tracking-wider text-[#B7BAC2]">
                                    Technology Stack
                                </p>
                                <div className="flex flex-wrap gap-2">
                                    {selectedProject.technologies.map((tech) => (
                                        <span
                                            key={tech.id}
                                            className="rounded-lg border border-[#303238] bg-[#101114] px-3 py-1 text-xs font-medium text-white"
                                        >
                                            {tech.name}
                                        </span>
                                    ))}
                                </div>
                            </div>
                        )}

                        <div className="mt-8 flex flex-wrap gap-3 border-t border-[#303238] pt-5">
                            {selectedProject.live_url && (
                                <a
                                    href={selectedProject.live_url}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="inline-flex items-center gap-2 rounded-xl px-5 py-2.5 text-sm font-semibold"
                                    style={{ backgroundColor: 'var(--accent)', color: 'var(--accent-fg)' }}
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
                                    className="inline-flex items-center gap-2 rounded-xl border border-[#303238] bg-[#101114] px-5 py-2.5 text-sm font-semibold text-white transition hover:border-[var(--accent)]"
                                >
                                    <GithubIcon className="h-4 w-4" />
                                    Source Code
                                </a>
                            )}
                        </div>
                    </div>
                </div>
            )}
        </section>
    );
};
