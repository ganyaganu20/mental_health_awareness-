const { DatabaseSync } = require('node:sqlite');
const path = require('path');
const fs = require('fs');
const dotenv = require('dotenv');

dotenv.config({ path: path.join(__dirname, '..', '.env') });

const dbPath = path.resolve(
  __dirname,
  '..',
  '..',
  process.env.SQLITE_DB_PATH || 'database/elevate.sqlite'
);

const dbDir = path.dirname(dbPath);
if (!fs.existsSync(dbDir)) {
  fs.mkdirSync(dbDir, { recursive: true });
}

const sqlite = new DatabaseSync(dbPath);
sqlite.exec('PRAGMA foreign_keys = ON;');
sqlite.exec('PRAGMA journal_mode = WAL;');

function normalizeRows(rows) {
  return rows.map((row) => ({ ...row }));
}

function normalizeParams(params = []) {
  return params.map((p) => {
    if (p === undefined) return null;
    if (typeof p === 'boolean') return p ? 1 : 0;
    return p;
  });
}

async function query(sql, params = []) {
  const stmt = sqlite.prepare(sql);
  const clean = normalizeParams(params);
  const trimmed = sql.trim().toUpperCase();
  if (trimmed.startsWith('SELECT') || trimmed.startsWith('PRAGMA') || trimmed.startsWith('WITH')) {
    return normalizeRows(stmt.all(...clean));
  }
  const info = stmt.run(...clean);
  return {
    insertId: Number(info.lastInsertRowid || 0),
    affectedRows: Number(info.changes || 0)
  };
}

async function transaction(fn) {
  sqlite.exec('BEGIN IMMEDIATE');
  try {
    const result = await fn({ query });
    sqlite.exec('COMMIT');
    return result;
  } catch (err) {
    try {
      sqlite.exec('ROLLBACK');
    } catch {}
    throw err;
  }
}

async function testConnection() {
  sqlite.prepare('SELECT 1 AS ok').get();
  return true;
}

module.exports = { sqlite, dbPath, query, transaction, testConnection };
