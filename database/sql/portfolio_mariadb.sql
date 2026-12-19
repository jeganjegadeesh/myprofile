-- ============================================================================
-- Dynamic Personal Portfolio Website - MariaDB 11.4 Schema & Starter Seed
-- Multi-User + Design Template Edition (all tables use `portfolio_` prefix)
-- Default Super Admin: admin@portfolio.local / Admin@123456 (change immediately)
-- ============================================================================

SET NAMES utf8mb4;
SET time_zone = '+00:00';
SET FOREIGN_KEY_CHECKS = 0;

CREATE TABLE IF NOT EXISTS `portfolio_admins` (
  `id` BIGINT UNSIGNED NOT NULL AUTO_INCREMENT,
  `name` VARCHAR(255) NOT NULL,
  `email` VARCHAR(190) NOT NULL,
  `slug` VARCHAR(100) NULL DEFAULT NULL,
  `email_verified_at` TIMESTAMP NULL DEFAULT NULL,
  `password` VARCHAR(255) NOT NULL,
  `role` VARCHAR(20) NOT NULL DEFAULT 'user',
  `is_active` TINYINT(1) NOT NULL DEFAULT 1,
  `is_primary` TINYINT(1) NOT NULL DEFAULT 0,
  `remember_token` VARCHAR(100) NULL DEFAULT NULL,
  `created_at` TIMESTAMP NULL DEFAULT NULL,
  `updated_at` TIMESTAMP NULL DEFAULT NULL,
  PRIMARY KEY (`id`),
  UNIQUE KEY `portfolio_admins_email_unique` (`email`),
  UNIQUE KEY `portfolio_admins_slug_unique` (`slug`),
  KEY `portfolio_admins_role_index` (`role`),
  KEY `portfolio_admins_is_primary_index` (`is_primary`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

CREATE TABLE IF NOT EXISTS `portfolio_password_reset_tokens` (
  `email` VARCHAR(190) NOT NULL,
  `token` VARCHAR(255) NOT NULL,
  `created_at` TIMESTAMP NULL DEFAULT NULL,
  PRIMARY KEY (`email`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

CREATE TABLE IF NOT EXISTS `portfolio_sessions` (
  `id` VARCHAR(190) NOT NULL,
  `user_id` BIGINT UNSIGNED NULL DEFAULT NULL,
  `ip_address` VARCHAR(45) NULL DEFAULT NULL,
  `user_agent` TEXT NULL DEFAULT NULL,
  `payload` LONGTEXT NOT NULL,
  `last_activity` INT NOT NULL,
  PRIMARY KEY (`id`),
  KEY `portfolio_sessions_user_id_index` (`user_id`),
  KEY `portfolio_sessions_last_activity_index` (`last_activity`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

CREATE TABLE IF NOT EXISTS `portfolio_cache` (
  `key` VARCHAR(190) NOT NULL,
  `value` MEDIUMTEXT NOT NULL,
  `expiration` INT NOT NULL,
  PRIMARY KEY (`key`),
  KEY `portfolio_cache_expiration_index` (`expiration`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

CREATE TABLE IF NOT EXISTS `portfolio_cache_locks` (
  `key` VARCHAR(190) NOT NULL,
  `owner` VARCHAR(255) NOT NULL,
  `expiration` INT NOT NULL,
  PRIMARY KEY (`key`),
  KEY `portfolio_cache_locks_expiration_index` (`expiration`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

CREATE TABLE IF NOT EXISTS `portfolio_jobs` (
  `id` BIGINT UNSIGNED NOT NULL AUTO_INCREMENT,
  `queue` VARCHAR(190) NOT NULL,
  `payload` LONGTEXT NOT NULL,
  `attempts` TINYINT UNSIGNED NOT NULL,
  `reserved_at` INT UNSIGNED NULL DEFAULT NULL,
  `available_at` INT UNSIGNED NOT NULL,
  `created_at` INT UNSIGNED NOT NULL,
  PRIMARY KEY (`id`),
  KEY `portfolio_jobs_queue_index` (`queue`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

CREATE TABLE IF NOT EXISTS `portfolio_job_batches` (
  `id` VARCHAR(190) NOT NULL,
  `name` VARCHAR(255) NOT NULL,
  `total_jobs` INT NOT NULL,
  `pending_jobs` INT NOT NULL,
  `failed_jobs` INT NOT NULL,
  `failed_job_ids` LONGTEXT NOT NULL,
  `options` MEDIUMTEXT NULL DEFAULT NULL,
  `cancelled_at` INT NULL DEFAULT NULL,
  `created_at` INT NOT NULL,
  `finished_at` INT NULL DEFAULT NULL,
  PRIMARY KEY (`id`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

CREATE TABLE IF NOT EXISTS `portfolio_failed_jobs` (
  `id` BIGINT UNSIGNED NOT NULL AUTO_INCREMENT,
  `uuid` VARCHAR(190) NOT NULL,
  `connection` TEXT NOT NULL,
  `queue` TEXT NOT NULL,
  `payload` LONGTEXT NOT NULL,
  `exception` LONGTEXT NOT NULL,
  `failed_at` TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
  PRIMARY KEY (`id`),
  UNIQUE KEY `portfolio_failed_jobs_uuid_unique` (`uuid`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

CREATE TABLE IF NOT EXISTS `portfolio_profile` (
  `id` BIGINT UNSIGNED NOT NULL AUTO_INCREMENT,
  `user_id` BIGINT UNSIGNED NULL DEFAULT NULL,
  `display_name` VARCHAR(255) NOT NULL,
  `professional_title` VARCHAR(255) NOT NULL,
  `profile_image` VARCHAR(255) NULL DEFAULT NULL,
  `short_description` TEXT NULL DEFAULT NULL,
  `professional_email` VARCHAR(190) NOT NULL,
  `phone_number` VARCHAR(40) NULL DEFAULT NULL,
  `location` VARCHAR(255) NULL DEFAULT NULL,
  `resume_pdf` VARCHAR(255) NULL DEFAULT NULL,
  `availability_status` VARCHAR(255) NULL DEFAULT NULL,
  `is_available` TINYINT(1) NOT NULL DEFAULT 1,
  `created_at` TIMESTAMP NULL DEFAULT NULL,
  `updated_at` TIMESTAMP NULL DEFAULT NULL,
  PRIMARY KEY (`id`),
  KEY `portfolio_profile_user_id_foreign` (`user_id`),
  CONSTRAINT `portfolio_profile_user_id_foreign` FOREIGN KEY (`user_id`) REFERENCES `portfolio_admins` (`id`) ON DELETE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

CREATE TABLE IF NOT EXISTS `portfolio_hero_sections` (
  `id` BIGINT UNSIGNED NOT NULL AUTO_INCREMENT,
  `user_id` BIGINT UNSIGNED NULL DEFAULT NULL,
  `main_heading` VARCHAR(255) NOT NULL,
  `highlighted_heading` VARCHAR(255) NULL DEFAULT NULL,
  `subtitle` VARCHAR(255) NULL DEFAULT NULL,
  `description` TEXT NULL DEFAULT NULL,
  `hero_image` VARCHAR(255) NULL DEFAULT NULL,
  `primary_btn_label` VARCHAR(255) NULL DEFAULT NULL,
  `primary_btn_url` VARCHAR(255) NULL DEFAULT NULL,
  `secondary_btn_label` VARCHAR(255) NULL DEFAULT NULL,
  `secondary_btn_url` VARCHAR(255) NULL DEFAULT NULL,
  `show_social_links` TINYINT(1) NOT NULL DEFAULT 1,
  `created_at` TIMESTAMP NULL DEFAULT NULL,
  `updated_at` TIMESTAMP NULL DEFAULT NULL,
  PRIMARY KEY (`id`),
  KEY `portfolio_hero_sections_user_id_foreign` (`user_id`),
  CONSTRAINT `portfolio_hero_sections_user_id_foreign` FOREIGN KEY (`user_id`) REFERENCES `portfolio_admins` (`id`) ON DELETE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

CREATE TABLE IF NOT EXISTS `portfolio_about_sections` (
  `id` BIGINT UNSIGNED NOT NULL AUTO_INCREMENT,
  `user_id` BIGINT UNSIGNED NULL DEFAULT NULL,
  `section_title` VARCHAR(255) NOT NULL DEFAULT 'About Me',
  `introduction` TEXT NULL DEFAULT NULL,
  `description` LONGTEXT NULL DEFAULT NULL,
  `about_image` VARCHAR(255) NULL DEFAULT NULL,
  `is_visible` TINYINT(1) NOT NULL DEFAULT 1,
  `created_at` TIMESTAMP NULL DEFAULT NULL,
  `updated_at` TIMESTAMP NULL DEFAULT NULL,
  PRIMARY KEY (`id`),
  KEY `portfolio_about_sections_user_id_foreign` (`user_id`),
  CONSTRAINT `portfolio_about_sections_user_id_foreign` FOREIGN KEY (`user_id`) REFERENCES `portfolio_admins` (`id`) ON DELETE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

CREATE TABLE IF NOT EXISTS `portfolio_about_highlights` (
  `id` BIGINT UNSIGNED NOT NULL AUTO_INCREMENT,
  `user_id` BIGINT UNSIGNED NULL DEFAULT NULL,
  `about_section_id` BIGINT UNSIGNED NULL DEFAULT NULL,
  `title` VARCHAR(255) NOT NULL,
  `description` TEXT NULL DEFAULT NULL,
  `icon` VARCHAR(60) NULL DEFAULT NULL,
  `display_order` INT UNSIGNED NOT NULL DEFAULT 0,
  `is_visible` TINYINT(1) NOT NULL DEFAULT 1,
  `created_at` TIMESTAMP NULL DEFAULT NULL,
  `updated_at` TIMESTAMP NULL DEFAULT NULL,
  PRIMARY KEY (`id`),
  KEY `portfolio_about_highlights_display_order_index` (`display_order`),
  KEY `portfolio_about_highlights_user_id_foreign` (`user_id`),
  CONSTRAINT `portfolio_about_highlights_user_id_foreign` FOREIGN KEY (`user_id`) REFERENCES `portfolio_admins` (`id`) ON DELETE CASCADE,
  CONSTRAINT `portfolio_about_highlights_about_section_id_foreign` FOREIGN KEY (`about_section_id`) REFERENCES `portfolio_about_sections` (`id`) ON DELETE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

CREATE TABLE IF NOT EXISTS `portfolio_about_statistics` (
  `id` BIGINT UNSIGNED NOT NULL AUTO_INCREMENT,
  `user_id` BIGINT UNSIGNED NULL DEFAULT NULL,
  `about_section_id` BIGINT UNSIGNED NULL DEFAULT NULL,
  `label` VARCHAR(255) NOT NULL,
  `value` VARCHAR(40) NOT NULL,
  `suffix` VARCHAR(16) NULL DEFAULT NULL,
  `display_order` INT UNSIGNED NOT NULL DEFAULT 0,
  `is_visible` TINYINT(1) NOT NULL DEFAULT 1,
  `created_at` TIMESTAMP NULL DEFAULT NULL,
  `updated_at` TIMESTAMP NULL DEFAULT NULL,
  PRIMARY KEY (`id`),
  KEY `portfolio_about_statistics_display_order_index` (`display_order`),
  KEY `portfolio_about_statistics_user_id_foreign` (`user_id`),
  CONSTRAINT `portfolio_about_statistics_user_id_foreign` FOREIGN KEY (`user_id`) REFERENCES `portfolio_admins` (`id`) ON DELETE CASCADE,
  CONSTRAINT `portfolio_about_statistics_about_section_id_foreign` FOREIGN KEY (`about_section_id`) REFERENCES `portfolio_about_sections` (`id`) ON DELETE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

CREATE TABLE IF NOT EXISTS `portfolio_website_settings` (
  `id` BIGINT UNSIGNED NOT NULL AUTO_INCREMENT,
  `user_id` BIGINT UNSIGNED NULL DEFAULT NULL,
  `website_title` VARCHAR(255) NOT NULL,
  `website_description` TEXT NULL DEFAULT NULL,
  `logo` VARCHAR(255) NULL DEFAULT NULL,
  `favicon` VARCHAR(255) NULL DEFAULT NULL,
  `theme_accent_color` VARCHAR(20) NOT NULL DEFAULT '#C5F467',
  `design_template` VARCHAR(40) NOT NULL DEFAULT 'design_a',
  `seo_title` VARCHAR(255) NULL DEFAULT NULL,
  `seo_description` TEXT NULL DEFAULT NULL,
  `og_image` VARCHAR(255) NULL DEFAULT NULL,
  `contact_heading` VARCHAR(255) NULL DEFAULT NULL,
  `contact_description` TEXT NULL DEFAULT NULL,
  `contact_email` VARCHAR(190) NULL DEFAULT NULL,
  `footer_text` TEXT NULL DEFAULT NULL,
  `copyright_text` VARCHAR(255) NULL DEFAULT NULL,
  `section_config` LONGTEXT NULL DEFAULT NULL,
  `qr_destination_url` VARCHAR(255) NULL DEFAULT NULL,
  `created_at` TIMESTAMP NULL DEFAULT NULL,
  `updated_at` TIMESTAMP NULL DEFAULT NULL,
  PRIMARY KEY (`id`),
  KEY `portfolio_website_settings_user_id_foreign` (`user_id`),
  CONSTRAINT `portfolio_website_settings_user_id_foreign` FOREIGN KEY (`user_id`) REFERENCES `portfolio_admins` (`id`) ON DELETE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

CREATE TABLE IF NOT EXISTS `portfolio_skill_categories` (
  `id` BIGINT UNSIGNED NOT NULL AUTO_INCREMENT,
  `user_id` BIGINT UNSIGNED NULL DEFAULT NULL,
  `name` VARCHAR(255) NOT NULL,
  `slug` VARCHAR(160) NOT NULL,
  `description` TEXT NULL DEFAULT NULL,
  `display_order` INT UNSIGNED NOT NULL DEFAULT 0,
  `is_active` TINYINT(1) NOT NULL DEFAULT 1,
  `created_at` TIMESTAMP NULL DEFAULT NULL,
  `updated_at` TIMESTAMP NULL DEFAULT NULL,
  PRIMARY KEY (`id`),
  UNIQUE KEY `portfolio_skill_categories_user_id_slug_unique` (`user_id`, `slug`),
  KEY `portfolio_skill_categories_display_order_index` (`display_order`),
  CONSTRAINT `portfolio_skill_categories_user_id_foreign` FOREIGN KEY (`user_id`) REFERENCES `portfolio_admins` (`id`) ON DELETE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

CREATE TABLE IF NOT EXISTS `portfolio_skills` (
  `id` BIGINT UNSIGNED NOT NULL AUTO_INCREMENT,
  `user_id` BIGINT UNSIGNED NULL DEFAULT NULL,
  `skill_category_id` BIGINT UNSIGNED NOT NULL,
  `name` VARCHAR(255) NOT NULL,
  `icon` VARCHAR(255) NULL DEFAULT NULL,
  `icon_type` VARCHAR(20) NOT NULL DEFAULT 'lucide',
  `proficiency` TINYINT UNSIGNED NULL DEFAULT NULL,
  `display_order` INT UNSIGNED NOT NULL DEFAULT 0,
  `is_active` TINYINT(1) NOT NULL DEFAULT 1,
  `created_at` TIMESTAMP NULL DEFAULT NULL,
  `updated_at` TIMESTAMP NULL DEFAULT NULL,
  PRIMARY KEY (`id`),
  KEY `portfolio_skills_display_order_index` (`display_order`),
  KEY `portfolio_skills_user_id_foreign` (`user_id`),
  CONSTRAINT `portfolio_skills_user_id_foreign` FOREIGN KEY (`user_id`) REFERENCES `portfolio_admins` (`id`) ON DELETE CASCADE,
  CONSTRAINT `portfolio_skills_skill_category_id_foreign` FOREIGN KEY (`skill_category_id`) REFERENCES `portfolio_skill_categories` (`id`) ON DELETE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

CREATE TABLE IF NOT EXISTS `portfolio_project_categories` (
  `id` BIGINT UNSIGNED NOT NULL AUTO_INCREMENT,
  `user_id` BIGINT UNSIGNED NULL DEFAULT NULL,
  `name` VARCHAR(255) NOT NULL,
  `slug` VARCHAR(160) NOT NULL,
  `display_order` INT UNSIGNED NOT NULL DEFAULT 0,
  `is_active` TINYINT(1) NOT NULL DEFAULT 1,
  `created_at` TIMESTAMP NULL DEFAULT NULL,
  `updated_at` TIMESTAMP NULL DEFAULT NULL,
  PRIMARY KEY (`id`),
  UNIQUE KEY `portfolio_project_categories_user_id_slug_unique` (`user_id`, `slug`),
  KEY `portfolio_project_categories_display_order_index` (`display_order`),
  CONSTRAINT `portfolio_project_categories_user_id_foreign` FOREIGN KEY (`user_id`) REFERENCES `portfolio_admins` (`id`) ON DELETE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

CREATE TABLE IF NOT EXISTS `portfolio_projects` (
  `id` BIGINT UNSIGNED NOT NULL AUTO_INCREMENT,
  `user_id` BIGINT UNSIGNED NULL DEFAULT NULL,
  `project_category_id` BIGINT UNSIGNED NULL DEFAULT NULL,
  `title` VARCHAR(255) NOT NULL,
  `slug` VARCHAR(160) NOT NULL,
  `short_description` TEXT NOT NULL,
  `detailed_description` LONGTEXT NULL DEFAULT NULL,
  `thumbnail` VARCHAR(255) NULL DEFAULT NULL,
  `github_url` VARCHAR(255) NULL DEFAULT NULL,
  `live_url` VARCHAR(255) NULL DEFAULT NULL,
  `is_featured` TINYINT(1) NOT NULL DEFAULT 0,
  `is_published` TINYINT(1) NOT NULL DEFAULT 1,
  `display_order` INT UNSIGNED NOT NULL DEFAULT 0,
  `created_at` TIMESTAMP NULL DEFAULT NULL,
  `updated_at` TIMESTAMP NULL DEFAULT NULL,
  PRIMARY KEY (`id`),
  UNIQUE KEY `portfolio_projects_user_id_slug_unique` (`user_id`, `slug`),
  KEY `portfolio_projects_is_featured_index` (`is_featured`),
  KEY `portfolio_projects_is_published_index` (`is_published`),
  KEY `portfolio_projects_display_order_index` (`display_order`),
  CONSTRAINT `portfolio_projects_user_id_foreign` FOREIGN KEY (`user_id`) REFERENCES `portfolio_admins` (`id`) ON DELETE CASCADE,
  CONSTRAINT `portfolio_projects_project_category_id_foreign` FOREIGN KEY (`project_category_id`) REFERENCES `portfolio_project_categories` (`id`) ON DELETE SET NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

CREATE TABLE IF NOT EXISTS `portfolio_project_images` (
  `id` BIGINT UNSIGNED NOT NULL AUTO_INCREMENT,
  `project_id` BIGINT UNSIGNED NOT NULL,
  `image_path` VARCHAR(255) NOT NULL,
  `caption` VARCHAR(255) NULL DEFAULT NULL,
  `display_order` INT UNSIGNED NOT NULL DEFAULT 0,
  `created_at` TIMESTAMP NULL DEFAULT NULL,
  `updated_at` TIMESTAMP NULL DEFAULT NULL,
  PRIMARY KEY (`id`),
  KEY `portfolio_project_images_display_order_index` (`display_order`),
  CONSTRAINT `portfolio_project_images_project_id_foreign` FOREIGN KEY (`project_id`) REFERENCES `portfolio_projects` (`id`) ON DELETE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

CREATE TABLE IF NOT EXISTS `portfolio_project_technologies` (
  `id` BIGINT UNSIGNED NOT NULL AUTO_INCREMENT,
  `project_id` BIGINT UNSIGNED NOT NULL,
  `name` VARCHAR(100) NOT NULL,
  `display_order` INT UNSIGNED NOT NULL DEFAULT 0,
  `created_at` TIMESTAMP NULL DEFAULT NULL,
  `updated_at` TIMESTAMP NULL DEFAULT NULL,
  PRIMARY KEY (`id`),
  CONSTRAINT `portfolio_project_technologies_project_id_foreign` FOREIGN KEY (`project_id`) REFERENCES `portfolio_projects` (`id`) ON DELETE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

CREATE TABLE IF NOT EXISTS `portfolio_experiences` (
  `id` BIGINT UNSIGNED NOT NULL AUTO_INCREMENT,
  `user_id` BIGINT UNSIGNED NULL DEFAULT NULL,
  `company_name` VARCHAR(255) NOT NULL,
  `job_title` VARCHAR(255) NOT NULL,
  `employment_type` VARCHAR(60) NULL DEFAULT NULL,
  `start_date` DATE NOT NULL,
  `end_date` DATE NULL DEFAULT NULL,
  `is_current` TINYINT(1) NOT NULL DEFAULT 0,
  `description` TEXT NULL DEFAULT NULL,
  `company_logo` VARCHAR(255) NULL DEFAULT NULL,
  `display_order` INT UNSIGNED NOT NULL DEFAULT 0,
  `is_visible` TINYINT(1) NOT NULL DEFAULT 1,
  `created_at` TIMESTAMP NULL DEFAULT NULL,
  `updated_at` TIMESTAMP NULL DEFAULT NULL,
  PRIMARY KEY (`id`),
  KEY `portfolio_experiences_display_order_index` (`display_order`),
  KEY `portfolio_experiences_user_id_foreign` (`user_id`),
  CONSTRAINT `portfolio_experiences_user_id_foreign` FOREIGN KEY (`user_id`) REFERENCES `portfolio_admins` (`id`) ON DELETE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

CREATE TABLE IF NOT EXISTS `portfolio_experience_responsibilities` (
  `id` BIGINT UNSIGNED NOT NULL AUTO_INCREMENT,
  `experience_id` BIGINT UNSIGNED NOT NULL,
  `responsibility` TEXT NOT NULL,
  `display_order` INT UNSIGNED NOT NULL DEFAULT 0,
  `created_at` TIMESTAMP NULL DEFAULT NULL,
  `updated_at` TIMESTAMP NULL DEFAULT NULL,
  PRIMARY KEY (`id`),
  CONSTRAINT `portfolio_experience_responsibilities_experience_id_foreign` FOREIGN KEY (`experience_id`) REFERENCES `portfolio_experiences` (`id`) ON DELETE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

CREATE TABLE IF NOT EXISTS `portfolio_experience_technologies` (
  `id` BIGINT UNSIGNED NOT NULL AUTO_INCREMENT,
  `experience_id` BIGINT UNSIGNED NOT NULL,
  `name` VARCHAR(100) NOT NULL,
  `display_order` INT UNSIGNED NOT NULL DEFAULT 0,
  `created_at` TIMESTAMP NULL DEFAULT NULL,
  `updated_at` TIMESTAMP NULL DEFAULT NULL,
  PRIMARY KEY (`id`),
  CONSTRAINT `portfolio_experience_technologies_experience_id_foreign` FOREIGN KEY (`experience_id`) REFERENCES `portfolio_experiences` (`id`) ON DELETE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

CREATE TABLE IF NOT EXISTS `portfolio_education` (
  `id` BIGINT UNSIGNED NOT NULL AUTO_INCREMENT,
  `user_id` BIGINT UNSIGNED NULL DEFAULT NULL,
  `institution_name` VARCHAR(255) NOT NULL,
  `qualification` VARCHAR(255) NOT NULL,
  `field_of_study` VARCHAR(255) NULL DEFAULT NULL,
  `start_year` VARCHAR(10) NOT NULL,
  `completion_year` VARCHAR(10) NULL DEFAULT NULL,
  `grade` VARCHAR(40) NULL DEFAULT NULL,
  `institution_logo` VARCHAR(255) NULL DEFAULT NULL,
  `description` TEXT NULL DEFAULT NULL,
  `display_order` INT UNSIGNED NOT NULL DEFAULT 0,
  `is_visible` TINYINT(1) NOT NULL DEFAULT 1,
  `created_at` TIMESTAMP NULL DEFAULT NULL,
  `updated_at` TIMESTAMP NULL DEFAULT NULL,
  PRIMARY KEY (`id`),
  KEY `portfolio_education_display_order_index` (`display_order`),
  KEY `portfolio_education_user_id_foreign` (`user_id`),
  CONSTRAINT `portfolio_education_user_id_foreign` FOREIGN KEY (`user_id`) REFERENCES `portfolio_admins` (`id`) ON DELETE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

CREATE TABLE IF NOT EXISTS `portfolio_certifications` (
  `id` BIGINT UNSIGNED NOT NULL AUTO_INCREMENT,
  `user_id` BIGINT UNSIGNED NULL DEFAULT NULL,
  `name` VARCHAR(255) NOT NULL,
  `issuing_organization` VARCHAR(255) NOT NULL,
  `issue_date` DATE NULL DEFAULT NULL,
  `expiry_date` DATE NULL DEFAULT NULL,
  `certificate_file` VARCHAR(255) NULL DEFAULT NULL,
  `credential_url` VARCHAR(255) NULL DEFAULT NULL,
  `description` TEXT NULL DEFAULT NULL,
  `display_order` INT UNSIGNED NOT NULL DEFAULT 0,
  `is_visible` TINYINT(1) NOT NULL DEFAULT 1,
  `created_at` TIMESTAMP NULL DEFAULT NULL,
  `updated_at` TIMESTAMP NULL DEFAULT NULL,
  PRIMARY KEY (`id`),
  KEY `portfolio_certifications_display_order_index` (`display_order`),
  KEY `portfolio_certifications_user_id_foreign` (`user_id`),
  CONSTRAINT `portfolio_certifications_user_id_foreign` FOREIGN KEY (`user_id`) REFERENCES `portfolio_admins` (`id`) ON DELETE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

CREATE TABLE IF NOT EXISTS `portfolio_social_links` (
  `id` BIGINT UNSIGNED NOT NULL AUTO_INCREMENT,
  `user_id` BIGINT UNSIGNED NULL DEFAULT NULL,
  `platform_name` VARCHAR(80) NOT NULL,
  `url` VARCHAR(255) NOT NULL,
  `icon` VARCHAR(60) NULL DEFAULT NULL,
  `display_order` INT UNSIGNED NOT NULL DEFAULT 0,
  `is_visible` TINYINT(1) NOT NULL DEFAULT 1,
  `created_at` TIMESTAMP NULL DEFAULT NULL,
  `updated_at` TIMESTAMP NULL DEFAULT NULL,
  PRIMARY KEY (`id`),
  KEY `portfolio_social_links_display_order_index` (`display_order`),
  KEY `portfolio_social_links_user_id_foreign` (`user_id`),
  CONSTRAINT `portfolio_social_links_user_id_foreign` FOREIGN KEY (`user_id`) REFERENCES `portfolio_admins` (`id`) ON DELETE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

CREATE TABLE IF NOT EXISTS `portfolio_contact_messages` (
  `id` BIGINT UNSIGNED NOT NULL AUTO_INCREMENT,
  `user_id` BIGINT UNSIGNED NULL DEFAULT NULL,
  `name` VARCHAR(255) NOT NULL,
  `email` VARCHAR(190) NOT NULL,
  `subject` VARCHAR(255) NOT NULL,
  `message` TEXT NOT NULL,
  `is_read` TINYINT(1) NOT NULL DEFAULT 0,
  `ip_address` VARCHAR(45) NULL DEFAULT NULL,
  `read_at` TIMESTAMP NULL DEFAULT NULL,
  `created_at` TIMESTAMP NULL DEFAULT NULL,
  `updated_at` TIMESTAMP NULL DEFAULT NULL,
  PRIMARY KEY (`id`),
  KEY `portfolio_contact_messages_is_read_index` (`is_read`),
  KEY `portfolio_contact_messages_user_id_foreign` (`user_id`),
  CONSTRAINT `portfolio_contact_messages_user_id_foreign` FOREIGN KEY (`user_id`) REFERENCES `portfolio_admins` (`id`) ON DELETE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- Starter Seed Data
INSERT INTO `portfolio_admins` (`id`, `name`, `email`, `slug`, `email_verified_at`, `password`, `role`, `is_active`, `is_primary`, `created_at`, `updated_at`) VALUES
(1, 'Portfolio Admin', 'admin@portfolio.local', 'owner', NOW(), '$2y$10$awlyvdjzC/S085SPBk/VOeHyCYkXH2lzYwSY8w3U9JGcciC1UhJki', 'admin', 1, 1, NOW(), NOW())
ON DUPLICATE KEY UPDATE `email` = VALUES(`email`);

INSERT INTO `portfolio_profile` (`id`, `user_id`, `display_name`, `professional_title`, `short_description`, `professional_email`, `phone_number`, `location`, `availability_status`, `is_available`, `created_at`, `updated_at`) VALUES
(1, 1, 'Alex Mercer', 'Full-Stack Software Engineer', 'Architecting resilient web platforms, mobile applications, and high-craft developer tools.', 'hello@jeganjegadeesh.in', '+91 90000 00000', 'Chennai, India', 'Available for select projects', 1, NOW(), NOW());

INSERT INTO `portfolio_hero_sections` (`id`, `user_id`, `main_heading`, `highlighted_heading`, `subtitle`, `description`, `primary_btn_label`, `primary_btn_url`, `secondary_btn_label`, `secondary_btn_url`, `show_social_links`, `created_at`, `updated_at`) VALUES
(1, 1, 'Engineering Digital', 'Products That Scale', 'Full-Stack Developer & Product Builder', 'Crafting fast, maintainable applications across Laravel, React, TypeScript, and cloud-native infrastructure—managed dynamically without touching code.', 'Explore Projects', '#projects', 'Get In Touch', '#contact', 1, NOW(), NOW());

INSERT INTO `portfolio_about_sections` (`id`, `user_id`, `section_title`, `introduction`, `description`, `is_visible`, `created_at`, `updated_at`) VALUES
(1, 1, 'About Me', 'Turning complex business workflows into crisp, dependable software.', 'I specialize in end-to-end product engineering—from database modeling and secure backend APIs to responsive, accessible interfaces.\n\nEvery piece of content you see on this portfolio is driven dynamically by a built-in content management system.', 1, NOW(), NOW());

INSERT INTO `portfolio_about_highlights` (`user_id`, `about_section_id`, `title`, `description`, `icon`, `display_order`, `is_visible`, `created_at`, `updated_at`) VALUES
(1, 1, 'Architecture First', 'Clean schemas, predictable state, and zero-bloat deployments.', 'Layers', 1, 1, NOW(), NOW()),
(1, 1, 'Performance & SEO', 'Server-rendered metadata, lazy media, and sub-second page loads.', 'Zap', 2, 1, NOW(), NOW()),
(1, 1, 'Security Minded', 'Strict validation, CSRF protection, and sanitized media pipelines.', 'ShieldCheck', 3, 1, NOW(), NOW());

INSERT INTO `portfolio_about_statistics` (`user_id`, `about_section_id`, `label`, `value`, `suffix`, `display_order`, `is_visible`, `created_at`, `updated_at`) VALUES
(1, 1, 'Years Experience', '5', '+', 1, 1, NOW(), NOW()),
(1, 1, 'Shipped Projects', '24', '+', 2, 1, NOW(), NOW()),
(1, 1, 'Client Satisfaction', '99', '%', 3, 1, NOW(), NOW());

INSERT INTO `portfolio_website_settings` (`id`, `user_id`, `website_title`, `website_description`, `theme_accent_color`, `design_template`, `seo_title`, `seo_description`, `contact_heading`, `contact_description`, `contact_email`, `footer_text`, `copyright_text`, `section_config`, `qr_destination_url`, `created_at`, `updated_at`) VALUES
(1, 1, 'Jegadeesh Portfolio', 'Dynamic Personal Portfolio & Engineering Showcase.', '#C5F467', 'design_a', 'Portfolio — Full-Stack Software Engineer', 'Explore projects, engineering experience, technical skills, and credentials.', 'Let''s Build Something Meaningful', 'Have a project in mind, a technical challenge, or an opportunity to discuss? Send a direct message below.', 'hello@jeganjegadeesh.in', 'Crafted dynamically via the integrated portfolio CMS.', '© 2026 Portfolio. All rights reserved.', '[{"key":"hero","label":"Home","visible":true},{"key":"about","label":"About","visible":true},{"key":"skills","label":"Skills","visible":true},{"key":"projects","label":"Projects","visible":true},{"key":"experience","label":"Experience","visible":true},{"key":"education","label":"Credentials","visible":true},{"key":"contact","label":"Contact","visible":true}]', 'https://jeganjegadeesh.in', NOW(), NOW());

SET FOREIGN_KEY_CHECKS = 1;
