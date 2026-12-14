-- =============================================================================
-- ELEVATE – Mental Health Awareness and Verified Helpline Directory
-- MySQL Database Schema
-- Community / Societal Project by CSE Students, CIT Gubbi
-- =============================================================================

CREATE DATABASE IF NOT EXISTS elevate_db
  CHARACTER SET utf8mb4
  COLLATE utf8mb4_unicode_ci;

USE elevate_db;

-- -----------------------------------------------------------------------------
-- 1. admins: Protected administrator accounts (passwords stored as bcrypt hashes)
-- -----------------------------------------------------------------------------
CREATE TABLE IF NOT EXISTS admins (
  id INT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
  username VARCHAR(60) NOT NULL UNIQUE,
  email VARCHAR(120) NOT NULL UNIQUE,
  password_hash VARCHAR(255) NOT NULL,
  full_name VARCHAR(120) NOT NULL,
  role ENUM('super_admin', 'verifier', 'editor') NOT NULL DEFAULT 'editor',
  is_active TINYINT(1) NOT NULL DEFAULT 1,
  last_login_at DATETIME NULL,
  created_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  INDEX idx_admins_active (is_active)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- -----------------------------------------------------------------------------
-- 2. categories: Shared taxonomy for helplines, articles, news, wellness, FAQs
-- -----------------------------------------------------------------------------
CREATE TABLE IF NOT EXISTS categories (
  id INT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
  slug VARCHAR(80) NOT NULL UNIQUE,
  name VARCHAR(120) NOT NULL,
  module_type ENUM('helpline', 'article', 'everyone', 'news', 'wellness', 'activity', 'faq') NOT NULL,
  description TEXT NULL,
  sort_order INT NOT NULL DEFAULT 0,
  created_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
  INDEX idx_categories_module (module_type, sort_order)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- -----------------------------------------------------------------------------
-- 3. helplines: Verified Indian helpline directory & TrustTrack records
-- -----------------------------------------------------------------------------
CREATE TABLE IF NOT EXISTS helplines (
  id INT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
  organization_name VARCHAR(180) NOT NULL,
  phone_number VARCHAR(60) NOT NULL,
  alternate_phone VARCHAR(60) NULL,
  state_location VARCHAR(120) NOT NULL DEFAULT 'Pan-India',
  city VARCHAR(100) NULL,
  languages VARCHAR(255) NOT NULL,
  category_id INT UNSIGNED NULL,
  support_type VARCHAR(120) NOT NULL,
  operating_hours VARCHAR(120) NOT NULL DEFAULT 'Check official source',
  is_toll_free TINYINT(1) NOT NULL DEFAULT 0,
  official_website VARCHAR(255) NULL,
  official_source_url VARCHAR(255) NOT NULL,
  description TEXT NULL,
  verification_status ENUM('verified', 'pending', 'outdated') NOT NULL DEFAULT 'pending',
  last_verified_date DATE NULL,
  next_reverify_date DATE NULL,
  verified_by_admin_id INT UNSIGNED NULL,
  is_sample TINYINT(1) NOT NULL DEFAULT 0,
  created_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  CONSTRAINT fk_helplines_category FOREIGN KEY (category_id) REFERENCES categories(id) ON DELETE SET NULL,
  CONSTRAINT fk_helplines_admin FOREIGN KEY (verified_by_admin_id) REFERENCES admins(id) ON DELETE SET NULL,
  INDEX idx_helplines_status (verification_status),
  INDEX idx_helplines_state (state_location),
  INDEX idx_helplines_support (support_type),
  INDEX idx_helplines_reverify (next_reverify_date)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- -----------------------------------------------------------------------------
-- 4. verification_logs: TrustTrack audit trail for helpline checks
-- -----------------------------------------------------------------------------
CREATE TABLE IF NOT EXISTS verification_logs (
  id INT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
  helpline_id INT UNSIGNED NOT NULL,
  admin_id INT UNSIGNED NULL,
  previous_status ENUM('verified', 'pending', 'outdated') NULL,
  new_status ENUM('verified', 'pending', 'outdated') NOT NULL,
  source_checked VARCHAR(255) NOT NULL,
  verification_notes TEXT NOT NULL,
  verified_on DATE NOT NULL,
  created_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
  CONSTRAINT fk_vlogs_helpline FOREIGN KEY (helpline_id) REFERENCES helplines(id) ON DELETE CASCADE,
  CONSTRAINT fk_vlogs_admin FOREIGN KEY (admin_id) REFERENCES admins(id) ON DELETE SET NULL,
  INDEX idx_vlogs_helpline (helpline_id, verified_on DESC)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- -----------------------------------------------------------------------------
-- 5. articles: Understand Mental Health (10 topics) & Mental Health for Everyone (14 groups)
-- -----------------------------------------------------------------------------
CREATE TABLE IF NOT EXISTS articles (
  id INT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
  slug VARCHAR(100) NOT NULL UNIQUE,
  title VARCHAR(180) NOT NULL,
  section_type ENUM('understand', 'everyone', 'awareness_guide') NOT NULL,
  category_id INT UNSIGNED NULL,
  summary TEXT NOT NULL,
  image_url VARCHAR(255) NULL,
  image_alt VARCHAR(255) NULL,
  content_json JSON NOT NULL,
  references_json JSON NULL,
  sort_order INT NOT NULL DEFAULT 0,
  is_published TINYINT(1) NOT NULL DEFAULT 1,
  author_admin_id INT UNSIGNED NULL,
  created_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  CONSTRAINT fk_articles_category FOREIGN KEY (category_id) REFERENCES categories(id) ON DELETE SET NULL,
  CONSTRAINT fk_articles_admin FOREIGN KEY (author_admin_id) REFERENCES admins(id) ON DELETE SET NULL,
  INDEX idx_articles_type (section_type, is_published, sort_order)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- -----------------------------------------------------------------------------
-- 6. news_items: MindWatch mental health news & verified developments
-- -----------------------------------------------------------------------------
CREATE TABLE IF NOT EXISTS news_items (
  id INT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
  headline VARCHAR(220) NOT NULL,
  summary TEXT NOT NULL,
  category_id INT UNSIGNED NULL,
  topic_tag VARCHAR(100) NOT NULL,
  publication_date DATE NOT NULL,
  source_name VARCHAR(140) NOT NULL,
  source_url VARCHAR(255) NOT NULL,
  image_url VARCHAR(255) NULL,
  image_alt VARCHAR(255) NULL,
  is_featured TINYINT(1) NOT NULL DEFAULT 0,
  is_sample TINYINT(1) NOT NULL DEFAULT 0,
  created_by_admin_id INT UNSIGNED NULL,
  created_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  CONSTRAINT fk_news_category FOREIGN KEY (category_id) REFERENCES categories(id) ON DELETE SET NULL,
  CONSTRAINT fk_news_admin FOREIGN KEY (created_by_admin_id) REFERENCES admins(id) ON DELETE SET NULL,
  INDEX idx_news_pubdate (publication_date DESC),
  INDEX idx_news_tag (topic_tag)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- -----------------------------------------------------------------------------
-- 7. wellness_resources: Tips, affirmations, challenges, myth vs fact, glossary, video config
-- -----------------------------------------------------------------------------
CREATE TABLE IF NOT EXISTS wellness_resources (
  id INT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
  resource_type ENUM('daily_tip', 'affirmation', 'little_act', 'kindness_act', 'myth_fact', 'glossary', 'poster', 'guide', 'video_config') NOT NULL,
  title VARCHAR(180) NOT NULL,
  content TEXT NOT NULL,
  extra_json JSON NULL,
  category_id INT UNSIGNED NULL,
  file_url VARCHAR(255) NULL,
  is_active TINYINT(1) NOT NULL DEFAULT 1,
  sort_order INT NOT NULL DEFAULT 0,
  created_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  CONSTRAINT fk_wellness_category FOREIGN KEY (category_id) REFERENCES categories(id) ON DELETE SET NULL,
  INDEX idx_wellness_type (resource_type, is_active, sort_order)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- -----------------------------------------------------------------------------
-- 8. translations: 6-language UI & content translation key-value store
-- -----------------------------------------------------------------------------
CREATE TABLE IF NOT EXISTS translations (
  id INT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
  translation_key VARCHAR(120) NOT NULL,
  lang_code ENUM('en', 'kn', 'hi', 'te', 'ta', 'ml') NOT NULL,
  translated_text TEXT NOT NULL,
  context_group VARCHAR(60) NOT NULL DEFAULT 'ui',
  updated_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  UNIQUE KEY uq_translation_key_lang (translation_key, lang_code),
  INDEX idx_translations_lang (lang_code, context_group)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- -----------------------------------------------------------------------------
-- 9. activities: Our Community workshops, seminars, outreach & stories of hope
-- -----------------------------------------------------------------------------
CREATE TABLE IF NOT EXISTS activities (
  id INT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
  title VARCHAR(180) NOT NULL,
  activity_type ENUM('workshop', 'seminar', 'college_activity', 'outreach', 'story_of_hope', 'poster_campaign', 'educational_event') NOT NULL,
  category_id INT UNSIGNED NULL,
  event_date DATE NULL,
  location VARCHAR(160) NULL,
  summary TEXT NOT NULL,
  details TEXT NULL,
  image_url VARCHAR(255) NULL,
  image_alt VARCHAR(255) NULL,
  is_sample TINYINT(1) NOT NULL DEFAULT 0,
  is_published TINYINT(1) NOT NULL DEFAULT 1,
  created_by_admin_id INT UNSIGNED NULL,
  created_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  CONSTRAINT fk_activities_category FOREIGN KEY (category_id) REFERENCES categories(id) ON DELETE SET NULL,
  CONSTRAINT fk_activities_admin FOREIGN KEY (created_by_admin_id) REFERENCES admins(id) ON DELETE SET NULL,
  INDEX idx_activities_type (activity_type, is_published, event_date DESC)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- -----------------------------------------------------------------------------
-- 10. faqs: Educational FAQs linked to Understand Mental Health topics & general help
-- -----------------------------------------------------------------------------
CREATE TABLE IF NOT EXISTS faqs (
  id INT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
  topic_slug VARCHAR(100) NOT NULL,
  question VARCHAR(255) NOT NULL,
  answer TEXT NOT NULL,
  category_id INT UNSIGNED NULL,
  sort_order INT NOT NULL DEFAULT 0,
  is_published TINYINT(1) NOT NULL DEFAULT 1,
  created_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  CONSTRAINT fk_faqs_category FOREIGN KEY (category_id) REFERENCES categories(id) ON DELETE SET NULL,
  INDEX idx_faqs_topic (topic_slug, is_published, sort_order)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;
