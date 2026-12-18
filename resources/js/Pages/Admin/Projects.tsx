import React, { useState } from 'react';
import { Head, router, useForm } from '@inertiajs/react';
import { Edit3, Eye, EyeOff, Plus, Search, Star, Trash2, X } from 'lucide-react';
import { AdminLayout } from '@/Layouts/AdminLayout';
import { ConfirmDialog } from '@/Components/Admin/ConfirmDialog';
import {
    Card,
    Field,
    ImageUploadField,
    PrimaryButton,
    ReorderButtons,
    ToggleSwitch,
    inputClass,
} from '@/Components/Admin/FormControls';
import { moveItem } from '@/Utils/reorder';
import type { Project, ProjectCategory } from '@/Types/portfolio';

interface ProjectsPageProps {
    categories: ProjectCategory[];
    projects: Project[];
}

export default function ProjectsPage({ categories, projects }: ProjectsPageProps) {
    const [search, setSearch] = useState('');
    const [statusFilter, setStatusFilter] = useState<'all' | 'published' | 'draft'>('all');

    const [editingCategory, setEditingCategory] = useState<ProjectCategory | null>(null);
    const catForm = useForm({ name: '', is_active: true });

    const [editingProject, setEditingProject] = useState<Project | null>(null);
    const [techInput, setTechInput] = useState('');
    const projectForm = useForm<{
        project_category_id: string;
        title: string;
        short_description: string;
        detailed_description: string;
        github_url: string;
        live_url: string;
        is_featured: boolean;
        is_published: boolean;
        thumbnail: File | null;
        remove_thumbnail: boolean;
        screenshots: File[];
        technologies: string[];
    }>({
        project_category_id: '',
        title: '',
        short_description: '',
        detailed_description: '',
        github_url: '',
        live_url: '',
        is_featured: false,
        is_published: true,
        thumbnail: null,
        remove_thumbnail: false,
        screenshots: [],
        technologies: [],
    });

    const [deleteTarget, setDeleteTarget] = useState<{
        type: 'project' | 'category' | 'image';
        id: number;
        name: string;
    } | null>(null);

    const submitCategory = (e: React.FormEvent) => {
        e.preventDefault();
        if (editingCategory) {
            catForm.put(`/admin/project-categories/${editingCategory.id}`, {
                preserveScroll: true,
                onSuccess: () => {
                    setEditingCategory(null);
                    catForm.reset();
                },
            });
        } else {
            catForm.post('/admin/project-categories', {
                preserveScroll: true,
                onSuccess: () => catForm.reset(),
            });
        }
    };

    const addTech = () => {
        const clean = techInput.trim();
        if (!clean || projectForm.data.technologies.includes(clean)) return;
        projectForm.setData('technologies', [...projectForm.data.technologies, clean]);
        setTechInput('');
    };

    const removeTech = (name: string) => {
        projectForm.setData(
            'technologies',
            projectForm.data.technologies.filter((t) => t !== name)
        );
    };

    const startEditProject = (project: Project) => {
        setEditingProject(project);
        projectForm.setData({
            project_category_id: project.project_category_id ? String(project.project_category_id) : '',
            title: project.title,
            short_description: project.short_description,
            detailed_description: project.detailed_description || '',
            github_url: project.github_url || '',
            live_url: project.live_url || '',
            is_featured: project.is_featured,
            is_published: project.is_published,
            thumbnail: null,
            remove_thumbnail: false,
            screenshots: [],
            technologies: project.technologies.map((t) => t.name),
        });
        window.scrollTo({ top: 0, behavior: 'smooth' });
    };

    const resetProjectForm = () => {
        setEditingProject(null);
        projectForm.reset();
        setTechInput('');
    };

    const submitProject = (e: React.FormEvent) => {
        e.preventDefault();
        const url = editingProject ? `/admin/projects/${editingProject.id}` : '/admin/projects';
        projectForm.post(url, {
            forceFormData: true,
            preserveScroll: true,
            onSuccess: resetProjectForm,
        });
    };

    const moveProject = (index: number, dir: -1 | 1) => {
        const next = moveItem(projects, index, dir);
        router.post('/admin/projects/reorder', { ids: next.map((p) => p.id) }, { preserveScroll: true });
    };

    const confirmDelete = () => {
        if (!deleteTarget) return;
        const urlMap = {
            project: `/admin/projects/${deleteTarget.id}`,
            category: `/admin/project-categories/${deleteTarget.id}`,
            image: `/admin/project-images/${deleteTarget.id}`,
        };
        router.delete(urlMap[deleteTarget.type], {
            preserveScroll: true,
            onFinish: () => setDeleteTarget(null),
        });
    };

    const filteredProjects = projects.filter((p) => {
        const matchesSearch =
            !search.trim() ||
            p.title.toLowerCase().includes(search.toLowerCase()) ||
            p.short_description.toLowerCase().includes(search.toLowerCase());
        const matchesStatus =
            statusFilter === 'all' ||
            (statusFilter === 'published' && p.is_published) ||
            (statusFilter === 'draft' && !p.is_published);
        return matchesSearch && matchesStatus;
    });

    return (
        <AdminLayout
            title="Projects Management"
            subtitle="Create projects, upload galleries, tag technologies, and control publishing"
        >
            <Head title="Projects Management" />

            <div className="space-y-8">
                {/* Project Form */}
                <Card
                    title={editingProject ? `Edit Project: ${editingProject.title}` : 'Create New Project'}
                    actions={
                        editingProject ? (
                            <button
                                type="button"
                                onClick={resetProjectForm}
                                className="inline-flex items-center gap-1 rounded-xl border border-[#303238] px-3 py-1.5 text-xs text-[#B7BAC2] hover:text-white"
                            >
                                <X className="h-3.5 w-3.5" />
                                Cancel Edit
                            </button>
                        ) : undefined
                    }
                >
                    <form onSubmit={submitProject} className="space-y-5">
                        <div className="grid gap-5 sm:grid-cols-2">
                            <Field label="Project Title" error={projectForm.errors.title} required>
                                <input
                                    type="text"
                                    required
                                    value={projectForm.data.title}
                                    onChange={(e) => projectForm.setData('title', e.target.value)}
                                    className={inputClass}
                                />
                            </Field>

                            <Field label="Category" error={projectForm.errors.project_category_id}>
                                <select
                                    value={projectForm.data.project_category_id}
                                    onChange={(e) =>
                                        projectForm.setData('project_category_id', e.target.value)
                                    }
                                    className={inputClass}
                                >
                                    <option value="">Uncategorized</option>
                                    {categories.map((cat) => (
                                        <option key={cat.id} value={cat.id}>
                                            {cat.name}
                                        </option>
                                    ))}
                                </select>
                            </Field>

                            <Field label="GitHub URL" error={projectForm.errors.github_url}>
                                <input
                                    type="url"
                                    value={projectForm.data.github_url}
                                    onChange={(e) => projectForm.setData('github_url', e.target.value)}
                                    placeholder="https://github.com/..."
                                    className={inputClass}
                                />
                            </Field>

                            <Field label="Live Demo URL" error={projectForm.errors.live_url}>
                                <input
                                    type="url"
                                    value={projectForm.data.live_url}
                                    onChange={(e) => projectForm.setData('live_url', e.target.value)}
                                    placeholder="https://..."
                                    className={inputClass}
                                />
                            </Field>
                        </div>

                        <Field label="Short Description" error={projectForm.errors.short_description} required>
                            <textarea
                                rows={2}
                                required
                                value={projectForm.data.short_description}
                                onChange={(e) => projectForm.setData('short_description', e.target.value)}
                                className={inputClass}
                            />
                        </Field>

                        <Field label="Detailed Description" error={projectForm.errors.detailed_description}>
                            <textarea
                                rows={4}
                                value={projectForm.data.detailed_description}
                                onChange={(e) => projectForm.setData('detailed_description', e.target.value)}
                                className={inputClass}
                            />
                        </Field>

                        {/* Technology tags */}
                        <Field label="Technology Stack">
                            <div className="flex gap-2">
                                <input
                                    type="text"
                                    value={techInput}
                                    onChange={(e) => setTechInput(e.target.value)}
                                    onKeyDown={(e) => {
                                        if (e.key === 'Enter') {
                                            e.preventDefault();
                                            addTech();
                                        }
                                    }}
                                    placeholder="Add technology (e.g. Laravel, React) and press Enter"
                                    className={inputClass}
                                />
                                <button
                                    type="button"
                                    onClick={addTech}
                                    className="rounded-xl border border-[#303238] bg-[#101114] px-4 text-xs font-semibold text-white hover:border-[var(--accent)]"
                                >
                                    Add
                                </button>
                            </div>
                            {projectForm.data.technologies.length > 0 && (
                                <div className="mt-2.5 flex flex-wrap gap-2">
                                    {projectForm.data.technologies.map((tech) => (
                                        <span
                                            key={tech}
                                            className="inline-flex items-center gap-1.5 rounded-lg border border-[#303238] bg-[#101114] px-2.5 py-1 text-xs text-white"
                                        >
                                            {tech}
                                            <button
                                                type="button"
                                                onClick={() => removeTech(tech)}
                                                className="text-[#B7BAC2] hover:text-red-400"
                                            >
                                                <X className="h-3 w-3" />
                                            </button>
                                        </span>
                                    ))}
                                </div>
                            )}
                        </Field>

                        <div className="grid gap-5 md:grid-cols-2">
                            <ImageUploadField
                                label="Project Thumbnail"
                                currentPath={editingProject?.thumbnail}
                                file={projectForm.data.thumbnail}
                                removed={projectForm.data.remove_thumbnail}
                                onFileChange={(file) => {
                                    projectForm.setData('thumbnail', file);
                                    if (file) projectForm.setData('remove_thumbnail', false);
                                }}
                                onRemove={() => projectForm.setData('remove_thumbnail', true)}
                                error={projectForm.errors.thumbnail}
                            />

                            <Field
                                label="Upload Project Screenshots (Multiple)"
                                error={projectForm.errors.screenshots}
                            >
                                <div className="rounded-xl border border-dashed border-[#303238] bg-[#101114] p-4">
                                    <input
                                        type="file"
                                        multiple
                                        accept="image/png,image/jpeg,image/webp"
                                        onChange={(e) =>
                                            projectForm.setData(
                                                'screenshots',
                                                Array.from(e.target.files ?? [])
                                            )
                                        }
                                        className="block w-full text-xs text-[#B7BAC2] file:mr-3 file:rounded-lg file:border-0 file:bg-[#191B20] file:px-3 file:py-1.5 file:text-xs file:font-semibold file:text-white"
                                    />
                                    {projectForm.data.screenshots.length > 0 && (
                                        <p className="mt-2 text-xs text-[var(--accent)]">
                                            {projectForm.data.screenshots.length} screenshot(s) queued for upload
                                        </p>
                                    )}
                                </div>
                            </Field>
                        </div>

                        {editingProject && editingProject.images.length > 0 && (
                            <div>
                                <p className="mb-2 text-xs font-semibold uppercase tracking-wider text-[#B7BAC2]">
                                    Existing Gallery Screenshots
                                </p>
                                <div className="flex flex-wrap gap-3">
                                    {editingProject.images.map((img) => (
                                        <div
                                            key={img.id}
                                            className="relative h-20 w-32 overflow-hidden rounded-xl border border-[#303238]"
                                        >
                                            <img
                                                src={`/${img.image_path}`}
                                                alt=""
                                                className="h-full w-full object-cover"
                                            />
                                            <button
                                                type="button"
                                                aria-label="Delete screenshot"
                                                onClick={() =>
                                                    setDeleteTarget({
                                                        type: 'image',
                                                        id: img.id,
                                                        name: 'screenshot',
                                                    })
                                                }
                                                className="absolute right-1 top-1 rounded-full bg-black/75 p-1 text-red-400 hover:text-red-300"
                                            >
                                                <Trash2 className="h-3.5 w-3.5" />
                                            </button>
                                        </div>
                                    ))}
                                </div>
                            </div>
                        )}

                        <div className="flex flex-wrap items-center justify-between gap-4 border-t border-[#303238] pt-4">
                            <div className="flex flex-wrap gap-6">
                                <ToggleSwitch
                                    checked={projectForm.data.is_published}
                                    onChange={(c) => projectForm.setData('is_published', c)}
                                    label="Published on public website"
                                />
                                <ToggleSwitch
                                    checked={projectForm.data.is_featured}
                                    onChange={(c) => projectForm.setData('is_featured', c)}
                                    label="Mark as Featured"
                                />
                            </div>
                            <PrimaryButton type="submit" disabled={projectForm.processing}>
                                <Plus className="h-4 w-4" />
                                {editingProject ? 'Update Project' : 'Create Project'}
                            </PrimaryButton>
                        </div>
                    </form>
                </Card>

                {/* Project Categories */}
                <Card title="Project Categories">
                    <form onSubmit={submitCategory} className="mb-4 flex flex-wrap items-center gap-3">
                        <input
                            type="text"
                            required
                            value={catForm.data.name}
                            onChange={(e) => catForm.setData('name', e.target.value)}
                            placeholder="Category name (e.g. Web Platforms)"
                            className="max-w-xs flex-1 rounded-xl border border-[#303238] bg-[#101114] px-3.5 py-2 text-sm text-white focus:border-[var(--accent)] focus:outline-none"
                        />
                        <PrimaryButton type="submit" disabled={catForm.processing}>
                            {editingCategory ? 'Update Category' : 'Add Category'}
                        </PrimaryButton>
                        {editingCategory && (
                            <button
                                type="button"
                                onClick={() => {
                                    setEditingCategory(null);
                                    catForm.reset();
                                }}
                                className="rounded-xl border border-[#303238] px-3 py-2 text-xs text-[#B7BAC2]"
                            >
                                Cancel
                            </button>
                        )}
                    </form>

                    <div className="flex flex-wrap gap-2.5">
                        {categories.map((cat) => (
                            <div
                                key={cat.id}
                                className="inline-flex items-center gap-2 rounded-xl border border-[#303238] bg-[#101114] px-3 py-1.5 text-xs text-white"
                            >
                                <span>{cat.name}</span>
                                <button
                                    type="button"
                                    onClick={() => {
                                        setEditingCategory(cat);
                                        catForm.setData({ name: cat.name, is_active: cat.is_active });
                                    }}
                                    className="text-[#B7BAC2] hover:text-white"
                                >
                                    <Edit3 className="h-3.5 w-3.5" />
                                </button>
                                <button
                                    type="button"
                                    onClick={() =>
                                        setDeleteTarget({
                                            type: 'category',
                                            id: cat.id,
                                            name: cat.name,
                                        })
                                    }
                                    className="text-red-400 hover:text-red-300"
                                >
                                    <Trash2 className="h-3.5 w-3.5" />
                                </button>
                            </div>
                        ))}
                    </div>
                </Card>

                {/* Projects List */}
                <Card
                    title={`Projects (${filteredProjects.length})`}
                    actions={
                        <div className="flex flex-wrap items-center gap-2">
                            <select
                                value={statusFilter}
                                onChange={(e) => setStatusFilter(e.target.value as 'all' | 'published' | 'draft')}
                                className="rounded-xl border border-[#303238] bg-[#101114] px-3 py-2 text-xs text-white focus:border-[var(--accent)] focus:outline-none"
                            >
                                <option value="all">All statuses</option>
                                <option value="published">Published</option>
                                <option value="draft">Drafts</option>
                            </select>

                            <div className="relative">
                                <Search className="pointer-events-none absolute left-3 top-2.5 h-3.5 w-3.5 text-[#B7BAC2]" />
                                <input
                                    type="search"
                                    value={search}
                                    onChange={(e) => setSearch(e.target.value)}
                                    placeholder="Search projects..."
                                    className="rounded-xl border border-[#303238] bg-[#101114] py-2 pl-8 pr-3 text-xs text-white focus:border-[var(--accent)] focus:outline-none"
                                />
                            </div>
                        </div>
                    }
                >
                    <div className="space-y-3">
                        {filteredProjects.map((project, idx) => (
                            <div
                                key={project.id}
                                className="flex flex-col gap-4 rounded-2xl border border-[#303238] bg-[#101114] p-4 sm:flex-row sm:items-center sm:justify-between"
                            >
                                <div className="flex items-start gap-4">
                                    {project.thumbnail ? (
                                        <img
                                            src={`/${project.thumbnail}`}
                                            alt={project.title}
                                            className="h-16 w-24 shrink-0 rounded-xl border border-[#303238] object-cover"
                                        />
                                    ) : (
                                        <div className="flex h-16 w-24 shrink-0 items-center justify-center rounded-xl border border-[#303238] bg-[#191B20] text-xs text-[#B7BAC2]">
                                            No image
                                        </div>
                                    )}
                                    <div>
                                        <div className="flex flex-wrap items-center gap-2">
                                            <h3 className="font-bold text-white">{project.title}</h3>
                                            {project.is_featured && (
                                                <span
                                                    className="rounded-full px-2 py-0.5 text-[10px] font-bold"
                                                    style={{
                                                        backgroundColor: 'var(--accent)',
                                                        color: 'var(--accent-fg)',
                                                    }}
                                                >
                                                    Featured
                                                </span>
                                            )}
                                            <span
                                                className={`rounded-full px-2 py-0.5 text-[10px] font-semibold ${
                                                    project.is_published
                                                        ? 'bg-emerald-500/15 text-emerald-400'
                                                        : 'bg-[#303238] text-[#B7BAC2]'
                                                }`}
                                            >
                                                {project.is_published ? 'Published' : 'Draft'}
                                            </span>
                                        </div>
                                        <p className="mt-1 line-clamp-1 text-xs text-[#B7BAC2]">
                                            {project.short_description}
                                        </p>
                                    </div>
                                </div>

                                <div className="flex flex-wrap items-center gap-2">
                                    {!search && statusFilter === 'all' && (
                                        <ReorderButtons
                                            index={idx}
                                            total={projects.length}
                                            onMove={(dir) => moveProject(idx, dir)}
                                        />
                                    )}
                                    <button
                                        type="button"
                                        title="Toggle featured"
                                        onClick={() =>
                                            router.patch(`/admin/projects/${project.id}/featured`, {}, { preserveScroll: true })
                                        }
                                        className={`rounded-lg border p-1.5 ${
                                            project.is_featured
                                                ? 'border-[var(--accent)] text-[var(--accent)]'
                                                : 'border-[#303238] text-[#B7BAC2]'
                                        }`}
                                    >
                                        <Star className="h-4 w-4" />
                                    </button>
                                    <button
                                        type="button"
                                        title="Toggle publish"
                                        onClick={() =>
                                            router.patch(`/admin/projects/${project.id}/publish`, {}, { preserveScroll: true })
                                        }
                                        className="rounded-lg border border-[#303238] p-1.5 text-[#B7BAC2] hover:text-white"
                                    >
                                        {project.is_published ? (
                                            <Eye className="h-4 w-4" />
                                        ) : (
                                            <EyeOff className="h-4 w-4" />
                                        )}
                                    </button>
                                    <button
                                        type="button"
                                        onClick={() => startEditProject(project)}
                                        className="rounded-lg border border-[#303238] p-1.5 text-[#B7BAC2] hover:text-white"
                                    >
                                        <Edit3 className="h-4 w-4" />
                                    </button>
                                    <button
                                        type="button"
                                        onClick={() =>
                                            setDeleteTarget({
                                                type: 'project',
                                                id: project.id,
                                                name: project.title,
                                            })
                                        }
                                        className="rounded-lg border border-[#303238] p-1.5 text-red-400 hover:border-red-500/60"
                                    >
                                        <Trash2 className="h-4 w-4" />
                                    </button>
                                </div>
                            </div>
                        ))}
                    </div>
                </Card>
            </div>

            <ConfirmDialog
                open={Boolean(deleteTarget)}
                title="Confirm Deletion"
                message={`Delete "${deleteTarget?.name}"? This cannot be undone.`}
                onConfirm={confirmDelete}
                onCancel={() => setDeleteTarget(null)}
            />
        </AdminLayout>
    );
}
