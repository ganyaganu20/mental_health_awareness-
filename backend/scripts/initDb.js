const fs = require('fs');
const path = require('path');
const bcrypt = require('bcryptjs');
const dotenv = require('dotenv');
const db = require('../config/db');
const { understandArticles, everyoneArticles } = require('./articlesData');

dotenv.config({ path: path.join(__dirname, '..', '.env') });

async function initDatabase() {
  console.log('1. Applying database/sqlite_schema.sql to:', db.dbPath);
  const schemaSql = fs.readFileSync(
    path.join(__dirname, '..', '..', 'database', 'sqlite_schema.sql'),
    'utf8'
  );
  db.sqlite.exec(schemaSql);

  console.log('2. Applying seed records from database/seed.sql...');
  let seedSql = fs.readFileSync(
    path.join(__dirname, '..', '..', 'database', 'seed.sql'),
    'utf8'
  );
  seedSql = seedSql
    .replace(/^\s*USE\s+elevate_db;\s*$/gim, '')
    .replace(/INSERT\s+IGNORE\s+INTO/gi, 'INSERT OR IGNORE INTO');

  db.sqlite.exec(seedSql);

  console.log('3. Seeding 10 Understand Mental Health & 14 Mental Health for Everyone articles...');
  for (const a of understandArticles) {
    await db.query(
      `INSERT INTO articles (slug, title, section_type, category_id, summary, image_url, image_alt, content_json, references_json, sort_order, is_published)
       VALUES (?, ?, 'understand', 6, ?, ?, ?, ?, ?, ?, 1)
       ON CONFLICT(slug) DO UPDATE SET
         title = excluded.title,
         summary = excluded.summary,
         image_url = excluded.image_url,
         image_alt = excluded.image_alt,
         content_json = excluded.content_json,
         references_json = excluded.references_json,
         sort_order = excluded.sort_order`,
      [
        a.slug,
        a.title,
        a.summary,
        a.image_url,
        a.image_alt,
        JSON.stringify(a.content_json),
        JSON.stringify(a.references_json),
        a.sort_order
      ]
    );
  }

  for (const a of everyoneArticles) {
    await db.query(
      `INSERT INTO articles (slug, title, section_type, category_id, summary, image_url, image_alt, content_json, references_json, sort_order, is_published)
       VALUES (?, ?, 'everyone', 7, ?, ?, ?, ?, ?, ?, 1)
       ON CONFLICT(slug) DO UPDATE SET
         title = excluded.title,
         summary = excluded.summary,
         image_url = excluded.image_url,
         image_alt = excluded.image_alt,
         content_json = excluded.content_json,
         sort_order = excluded.sort_order`,
      [
        a.slug,
        a.title,
        a.summary,
        a.image_url,
        a.image_alt,
        JSON.stringify(a.content_json),
        JSON.stringify([{ label: 'Tele-MANAS National Portal', url: 'https://telemanas.mohfw.gov.in' }]),
        a.sort_order
      ]
    );
  }

  console.log('4. Seeding initial Admin account...');
  const adminUser = process.env.ADMIN_USERNAME || 'admin';
  const adminEmail = process.env.ADMIN_EMAIL || 'admin@elevate-cit.org';
  const adminPass = process.env.ADMIN_PASSWORD || 'ElevateAdmin@2026';
  const hash = await bcrypt.hash(adminPass, 12);

  await db.query(
    `INSERT INTO admins (username, email, password_hash, full_name, role, is_active)
     VALUES (?, ?, ?, 'CIT Gubbi Project Administrator', 'super_admin', 1)
     ON CONFLICT(username) DO UPDATE SET email = excluded.email, is_active = 1`,
    [adminUser, adminEmail, hash]
  );

  console.log('SQLite database initialized successfully!');
  console.log('Database file:', db.dbPath);
  console.log('Admin username:', adminUser);
}

initDatabase().catch((err) => {
  console.error('Failed to initialize SQLite database:', err);
  process.exit(1);
});
