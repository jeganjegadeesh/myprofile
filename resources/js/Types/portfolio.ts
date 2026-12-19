export interface AdminUser {
    id: number;
    name: string;
    email: string;
    slug: string;
    role: 'admin' | 'user' | string;
    is_admin: boolean;
    is_primary: boolean;
}

export interface ManagedUser {
    id: number;
    name: string;
    email: string;
    slug: string;
    role: 'admin' | 'user';
    is_active: boolean;
    is_primary: boolean;
    projects_count: number;
    design_template: string;
    professional_title: string | null;
    public_url: string;
    created_at: string | null;
}

export interface DesignOption {
    key: string;
    name: string;
    description: string;
    badge: string;
}

export interface SeoProps {
    title: string;
    description: string;
    og_image: string | null;
    favicon: string | null;
    accent_color: string;
    accent_fg: string;
    design_template?: string;
}

export interface FlashProps {
    success?: string | null;
    error?: string | null;
}

export interface SharedPageProps {
    auth: {
        admin: AdminUser | null;
    };
    flash: FlashProps;
    seo: SeoProps;
    [key: string]: unknown;
}

export interface SectionConfigItem {
    key: 'hero' | 'about' | 'skills' | 'projects' | 'experience' | 'education' | 'contact' | string;
    label: string;
    visible: boolean;
}

export interface WebsiteSetting {
    id?: number | null;
    website_title: string;
    website_description: string;
    logo: string | null;
    favicon: string | null;
    theme_accent_color: string;
    theme_accent_fg: string;
    design_template: string;
    seo_title: string;
    seo_description: string;
    og_image: string | null;
    contact_heading: string;
    contact_description: string;
    contact_email: string | null;
    footer_text: string;
    copyright_text: string;
    section_config: SectionConfigItem[];
    qr_destination_url: string;
}

export interface Profile {
    id: number;
    display_name: string;
    professional_title: string;
    profile_image: string | null;
    short_description: string | null;
    professional_email: string;
    phone_number: string | null;
    location: string | null;
    resume_pdf: string | null;
    availability_status: string | null;
    is_available: boolean;
}

export interface HeroSectionData {
    id: number;
    main_heading: string;
    highlighted_heading: string | null;
    subtitle: string | null;
    description: string | null;
    hero_image: string | null;
    primary_btn_label: string | null;
    primary_btn_url: string | null;
    secondary_btn_label: string | null;
    secondary_btn_url: string | null;
    show_social_links: boolean;
}

export interface AboutHighlight {
    id: number;
    about_section_id: number | null;
    title: string;
    description: string | null;
    icon: string | null;
    display_order: number;
    is_visible: boolean;
}

export interface AboutStatistic {
    id: number;
    about_section_id: number | null;
    label: string;
    value: string;
    suffix: string | null;
    display_order: number;
    is_visible: boolean;
}

export interface AboutSectionData {
    id: number;
    section_title: string;
    introduction: string | null;
    description: string | null;
    about_image: string | null;
    is_visible: boolean;
    highlights: AboutHighlight[];
    statistics: AboutStatistic[];
}

export interface Skill {
    id: number;
    skill_category_id: number;
    name: string;
    icon: string | null;
    icon_type: 'lucide' | 'image' | string;
    proficiency: number | null;
    display_order: number;
    is_active: boolean;
}

export interface SkillCategory {
    id: number;
    name: string;
    slug: string;
    description: string | null;
    display_order: number;
    is_active: boolean;
    skills: Skill[];
}

export interface ProjectCategory {
    id: number;
    name: string;
    slug: string;
    display_order: number;
    is_active: boolean;
}

export interface ProjectImage {
    id: number;
    project_id: number;
    image_path: string;
    caption: string | null;
    display_order: number;
}

export interface ProjectTechnology {
    id: number;
    project_id: number;
    name: string;
    display_order: number;
}

export interface Project {
    id: number;
    project_category_id: number | null;
    category: { id: number; name: string; slug: string } | null;
    title: string;
    slug: string;
    short_description: string;
    detailed_description: string | null;
    thumbnail: string | null;
    github_url: string | null;
    live_url: string | null;
    is_featured: boolean;
    is_published: boolean;
    display_order: number;
    images: ProjectImage[];
    technologies: ProjectTechnology[];
}

export interface ExperienceResponsibility {
    id: number;
    experience_id: number;
    responsibility: string;
    display_order: number;
}

export interface ExperienceTechnology {
    id: number;
    experience_id: number;
    name: string;
    display_order: number;
}

export interface Experience {
    id: number;
    company_name: string;
    job_title: string;
    employment_type: string | null;
    start_date: string;
    end_date: string | null;
    is_current: boolean;
    description: string | null;
    company_logo: string | null;
    display_order: number;
    is_visible: boolean;
    responsibilities: ExperienceResponsibility[];
    technologies: ExperienceTechnology[];
}

export interface Education {
    id: number;
    institution_name: string;
    qualification: string;
    field_of_study: string | null;
    start_year: string;
    completion_year: string | null;
    grade: string | null;
    institution_logo: string | null;
    description: string | null;
    display_order: number;
    is_visible: boolean;
}

export interface Certification {
    id: number;
    name: string;
    issuing_organization: string;
    issue_date: string | null;
    expiry_date: string | null;
    certificate_file: string | null;
    credential_url: string | null;
    description: string | null;
    display_order: number;
    is_visible: boolean;
}

export interface SocialLink {
    id: number;
    platform_name: string;
    url: string;
    icon: string | null;
    display_order: number;
    is_visible: boolean;
}

export interface ContactMessage {
    id: number;
    name: string;
    email: string;
    subject: string;
    message: string;
    is_read: boolean;
    ip_address: string | null;
    read_at: string | null;
    created_at: string;
}

export interface PublicPortfolioPayload {
    owner: {
        id: number;
        name: string;
        slug: string;
        is_primary: boolean;
    };
    contactAction: string;
    settings: WebsiteSetting;
    profile: Profile | null;
    hero: HeroSectionData | null;
    about: AboutSectionData | null;
    skillCategories: SkillCategory[];
    projectCategories: ProjectCategory[];
    projects: Project[];
    experiences: Experience[];
    education: Education[];
    certifications: Certification[];
    socialLinks: SocialLink[];
}
