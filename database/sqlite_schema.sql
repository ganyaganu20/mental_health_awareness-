-- =============================================================================
-- ELEVATE – Mental Health Awareness and Verified Helpline Directory
-- SQLite Database Schema (Passwordless Local Database)
-- =============================================================================

PRAGMA foreign_keys = ON;

-- 1. admins
CREATE TABLE IF NOT EXISTS admins (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  username TEXT NOT NULL UNIQUE,
  email TEXT NOT NULL UNIQUE,
  password_hash TEXT NOT NULL,
  full_name TEXT NOT NULL,
  role TEXT NOT NULL DEFAULT 'editor' CHECK(role IN ('super_admin', 'verifier', 'editor')),
  is_active INTEGER NOT NULL DEFAULT 1,
  last_login_at TEXT NULL,
  created_at TEXT NOT NULL DEFAULT (DATETIME('now')),
  updated_at TEXT NOT NULL DEFAULT (DATETIME('now'))
);
CREATE INDEX IF NOT EXISTS idx_admins_active ON admins(is_active);

-- 2. categories
CREATE TABLE IF NOT EXISTS categories (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  slug TEXT NOT NULL UNIQUE,
  name TEXT NOT NULL,
  module_type TEXT NOT NULL CHECK(module_type IN ('helpline', 'article', 'everyone', 'news', 'wellness', 'activity', 'faq')),
  description TEXT NULL,
  sort_order INTEGER NOT NULL DEFAULT 0,
  created_at TEXT NOT NULL DEFAULT (DATETIME('now'))
);
CREATE INDEX IF NOT EXISTS idx_categories_module ON categories(module_type, sort_order);

-- 3. helplines
CREATE TABLE IF NOT EXISTS helplines (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  organization_name TEXT NOT NULL,
  phone_number TEXT NOT NULL,
  alternate_phone TEXT NULL,
  state_location TEXT NOT NULL DEFAULT 'Pan-India',
  city TEXT NULL,
  languages TEXT NOT NULL,
  category_id INTEGER NULL REFERENCES categories(id) ON DELETE SET NULL,
  support_type TEXT NOT NULL,
  operating_hours TEXT NOT NULL DEFAULT 'Check official source',
  is_toll_free INTEGER NOT NULL DEFAULT 0,
  official_website TEXT NULL,
  official_source_url TEXT NOT NULL,
  description TEXT NULL,
  verification_status TEXT NOT NULL DEFAULT 'pending' CHECK(verification_status IN ('verified', 'pending', 'outdated')),
  last_verified_date TEXT NULL,
  next_reverify_date TEXT NULL,
  verified_by_admin_id INTEGER NULL REFERENCES admins(id) ON DELETE SET NULL,
  is_sample INTEGER NOT NULL DEFAULT 0,
  created_at TEXT NOT NULL DEFAULT (DATETIME('now')),
  updated_at TEXT NOT NULL DEFAULT (DATETIME('now'))
);
CREATE INDEX IF NOT EXISTS idx_helplines_status ON helplines(verification_status);
CREATE INDEX IF NOT EXISTS idx_helplines_state ON helplines(state_location);
CREATE INDEX IF NOT EXISTS idx_helplines_reverify ON helplines(next_reverify_date);

-- 4. verification_logs
CREATE TABLE IF NOT EXISTS verification_logs (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  helpline_id INTEGER NOT NULL REFERENCES helplines(id) ON DELETE CASCADE,
  admin_id INTEGER NULL REFERENCES admins(id) ON DELETE SET NULL,
  previous_status TEXT NULL CHECK(previous_status IS NULL OR previous_status IN ('verified', 'pending', 'outdated')),
  new_status TEXT NOT NULL CHECK(new_status IN ('verified', 'pending', 'outdated')),
  source_checked TEXT NOT NULL,
  verification_notes TEXT NOT NULL,
  verified_on TEXT NOT NULL,
  created_at TEXT NOT NULL DEFAULT (DATETIME('now'))
);
CREATE INDEX IF NOT EXISTS idx_vlogs_helpline ON verification_logs(helpline_id, verified_on DESC);

-- 5. articles
CREATE TABLE IF NOT EXISTS articles (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  slug TEXT NOT NULL UNIQUE,
  title TEXT NOT NULL,
  section_type TEXT NOT NULL CHECK(section_type IN ('understand', 'everyone', 'awareness_guide')),
  category_id INTEGER NULL REFERENCES categories(id) ON DELETE SET NULL,
  summary TEXT NOT NULL,
  image_url TEXT NULL,
  image_alt TEXT NULL,
  content_json TEXT NOT NULL,
  references_json TEXT NULL,
  sort_order INTEGER NOT NULL DEFAULT 0,
  is_published INTEGER NOT NULL DEFAULT 1,
  author_admin_id INTEGER NULL REFERENCES admins(id) ON DELETE SET NULL,
  created_at TEXT NOT NULL DEFAULT (DATETIME('now')),
  updated_at TEXT NOT NULL DEFAULT (DATETIME('now'))
);
CREATE INDEX IF NOT EXISTS idx_articles_type ON articles(section_type, is_published, sort_order);

-- 6. news_items
CREATE TABLE IF NOT EXISTS news_items (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  headline TEXT NOT NULL,
  summary TEXT NOT NULL,
  category_id INTEGER NULL REFERENCES categories(id) ON DELETE SET NULL,
  topic_tag TEXT NOT NULL,
  publication_date TEXT NOT NULL,
  source_name TEXT NOT NULL,
  source_url TEXT NOT NULL,
  image_url TEXT NULL,
  image_alt TEXT NULL,
  is_featured INTEGER NOT NULL DEFAULT 0,
  is_sample INTEGER NOT NULL DEFAULT 0,
  created_by_admin_id INTEGER NULL REFERENCES admins(id) ON DELETE SET NULL,
  created_at TEXT NOT NULL DEFAULT (DATETIME('now')),
  updated_at TEXT NOT NULL DEFAULT (DATETIME('now'))
);
CREATE INDEX IF NOT EXISTS idx_news_pubdate ON news_items(publication_date DESC);

-- 7. wellness_resources
CREATE TABLE IF NOT EXISTS wellness_resources (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  resource_type TEXT NOT NULL CHECK(resource_type IN ('daily_tip', 'affirmation', 'little_act', 'kindness_act', 'myth_fact', 'glossary', 'poster', 'guide', 'video_config')),
  title TEXT NOT NULL,
  content TEXT NOT NULL,
  extra_json TEXT NULL,
  category_id INTEGER NULL REFERENCES categories(id) ON DELETE SET NULL,
  file_url TEXT NULL,
  is_active INTEGER NOT NULL DEFAULT 1,
  sort_order INTEGER NOT NULL DEFAULT 0,
  created_at TEXT NOT NULL DEFAULT (DATETIME('now')),
  updated_at TEXT NOT NULL DEFAULT (DATETIME('now'))
);
CREATE INDEX IF NOT EXISTS idx_wellness_type ON wellness_resources(resource_type, is_active, sort_order);

-- 8. translations
CREATE TABLE IF NOT EXISTS translations (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  translation_key TEXT NOT NULL,
  lang_code TEXT NOT NULL CHECK(lang_code IN ('en', 'kn', 'hi', 'te', 'ta', 'ml')),
  translated_text TEXT NOT NULL,
  context_group TEXT NOT NULL DEFAULT 'ui',
  updated_at TEXT NOT NULL DEFAULT (DATETIME('now')),
  UNIQUE (translation_key, lang_code)
);
CREATE INDEX IF NOT EXISTS idx_translations_lang ON translations(lang_code, context_group);

-- 9. activities
CREATE TABLE IF NOT EXISTS activities (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  title TEXT NOT NULL,
  activity_type TEXT NOT NULL CHECK(activity_type IN ('workshop', 'seminar', 'college_activity', 'outreach', 'story_of_hope', 'poster_campaign', 'educational_event')),
  category_id INTEGER NULL REFERENCES categories(id) ON DELETE SET NULL,
  event_date TEXT NULL,
  location TEXT NULL,
  summary TEXT NOT NULL,
  details TEXT NULL,
  image_url TEXT NULL,
  image_alt TEXT NULL,
  is_sample INTEGER NOT NULL DEFAULT 0,
  is_published INTEGER NOT NULL DEFAULT 1,
  created_by_admin_id INTEGER NULL REFERENCES admins(id) ON DELETE SET NULL,
  created_at TEXT NOT NULL DEFAULT (DATETIME('now')),
  updated_at TEXT NOT NULL DEFAULT (DATETIME('now'))
);
CREATE INDEX IF NOT EXISTS idx_activities_type ON activities(activity_type, is_published, event_date DESC);

-- 10. faqs
CREATE TABLE IF NOT EXISTS faqs (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  topic_slug TEXT NOT NULL,
  question TEXT NOT NULL,
  answer TEXT NOT NULL,
  category_id INTEGER NULL REFERENCES categories(id) ON DELETE SET NULL,
  sort_order INTEGER NOT NULL DEFAULT 0,
  is_published INTEGER NOT NULL DEFAULT 1,
  created_at TEXT NOT NULL DEFAULT (DATETIME('now')),
  updated_at TEXT NOT NULL DEFAULT (DATETIME('now'))
);
CREATE INDEX IF NOT EXISTS idx_faqs_topic ON faqs(topic_slug, is_published, sort_order);
