const db = require('../config/db');

const SUPPORTED_LANGS = new Set(['en', 'kn', 'hi', 'te', 'ta', 'ml']);

async function getTranslationsByLang(req, res, next) {
  try {
    const lang = SUPPORTED_LANGS.has(req.query.lang) ? req.query.lang : 'en';
    const rows = await db.query(
      'SELECT translation_key, translated_text, context_group FROM translations WHERE lang_code = ? ORDER BY translation_key ASC',
      [lang]
    );
    const map = {};
    rows.forEach((r) => {
      map[r.translation_key] = r.translated_text;
    });
    res.json({ lang, translations: map, count: rows.length });
  } catch (err) {
    next(err);
  }
}

async function listAllTranslations(req, res, next) {
  try {
    const { lang, q } = req.query;
    const conditions = [];
    const params = [];
    if (lang && SUPPORTED_LANGS.has(lang)) {
      conditions.push('lang_code = ?');
      params.push(lang);
    }
    if (q && q.trim()) {
      const term = `%${q.trim()}%`;
      conditions.push('(translation_key LIKE ? OR translated_text LIKE ?)');
      params.push(term, term);
    }
    const where = conditions.length ? `WHERE ${conditions.join(' AND ')}` : '';
    const rows = await db.query(
      `SELECT * FROM translations ${where} ORDER BY translation_key ASC, lang_code ASC`,
      params
    );
    res.json({ translations: rows });
  } catch (err) {
    next(err);
  }
}

async function upsertTranslation(req, res, next) {
  try {
    const { translation_key, lang_code, translated_text, context_group } = req.body;
    if (!SUPPORTED_LANGS.has(lang_code)) {
      return res.status(400).json({ error: 'Unsupported language code.' });
    }
    await db.query(
      `INSERT INTO translations (translation_key, lang_code, translated_text, context_group)
       VALUES (?, ?, ?, ?)
       ON CONFLICT(translation_key, lang_code) DO UPDATE SET
         translated_text = excluded.translated_text,
         context_group = excluded.context_group,
         updated_at = DATETIME('now')`,
      [translation_key.trim(), lang_code, translated_text, context_group || 'ui']
    );
    res.json({ message: 'Translation saved.' });
  } catch (err) {
    next(err);
  }
}

async function deleteTranslation(req, res, next) {
  try {
    const result = await db.query('DELETE FROM translations WHERE id = ?', [Number(req.params.id)]);
    if (!result.affectedRows) {
      return res.status(404).json({ error: 'Translation not found.' });
    }
    res.json({ message: 'Translation deleted.' });
  } catch (err) {
    next(err);
  }
}

module.exports = { getTranslationsByLang, listAllTranslations, upsertTranslation, deleteTranslation };
