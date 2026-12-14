const db = require('../config/db');

function parseJsonSafe(value, fallback) {
  if (value === null || value === undefined) return fallback;
  if (typeof value === 'object') return value;
  try {
    return JSON.parse(value);
  } catch {
    return fallback;
  }
}

async function listArticles(req, res, next) {
  try {
    const { section_type, q, includeUnpublished } = req.query;
    const conditions = [];
    const params = [];

    if (includeUnpublished !== 'true') {
      conditions.push('a.is_published = 1');
    }

    if (section_type) {
      conditions.push('a.section_type = ?');
      params.push(section_type);
    }

    if (q && q.trim()) {
      const term = `%${q.trim()}%`;
      conditions.push('(a.title LIKE ? OR a.summary LIKE ?)');
      params.push(term, term);
    }

    const where = conditions.length ? `WHERE ${conditions.join(' AND ')}` : '';
    const rows = await db.query(
      `SELECT a.*, c.name AS category_name
       FROM articles a
       LEFT JOIN categories c ON a.category_id = c.id
       ${where}
       ORDER BY a.sort_order ASC, a.id ASC`,
      params
    );

    const articles = rows.map((r) => ({
      ...r,
      content_json: parseJsonSafe(r.content_json, {}),
      references_json: parseJsonSafe(r.references_json, [])
    }));

    res.json({ articles });
  } catch (err) {
    next(err);
  }
}

async function getArticleBySlug(req, res, next) {
  try {
    const rows = await db.query(
      `SELECT a.*, c.name AS category_name
       FROM articles a
       LEFT JOIN categories c ON a.category_id = c.id
       WHERE a.slug = ? LIMIT 1`,
      [req.params.slug]
    );

    if (!rows.length) {
      return res.status(404).json({ error: 'Article not found.' });
    }

    const article = {
      ...rows[0],
      content_json: parseJsonSafe(rows[0].content_json, {}),
      references_json: parseJsonSafe(rows[0].references_json, [])
    };

    const faqs = await db.query(
      'SELECT * FROM faqs WHERE topic_slug = ? AND is_published = 1 ORDER BY sort_order ASC, id ASC',
      [req.params.slug]
    );

    res.json({ article, faqs });
  } catch (err) {
    next(err);
  }
}

async function createArticle(req, res, next) {
  try {
    const {
      slug,
      title,
      section_type,
      category_id,
      summary,
      image_url,
      image_alt,
      content_json,
      references_json,
      sort_order,
      is_published
    } = req.body;

    const result = await db.query(
      `INSERT INTO articles (
        slug, title, section_type, category_id, summary, image_url, image_alt,
        content_json, references_json, sort_order, is_published, author_admin_id
      ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`,
      [
        slug,
        title,
        section_type,
        category_id || null,
        summary,
        image_url || null,
        image_alt || title,
        JSON.stringify(content_json || {}),
        JSON.stringify(references_json || []),
        Number(sort_order || 0),
        is_published === false ? 0 : 1,
        req.admin.id
      ]
    );

    res.status(201).json({ id: result.insertId, message: 'Article created.' });
  } catch (err) {
    next(err);
  }
}

async function updateArticle(req, res, next) {
  try {
    const id = Number(req.params.id);
    const existing = await db.query('SELECT * FROM articles WHERE id = ? LIMIT 1', [id]);
    if (!existing.length) {
      return res.status(404).json({ error: 'Article not found.' });
    }

    const cur = existing[0];
    const b = req.body;

    await db.query(
      `UPDATE articles SET
        title = ?, section_type = ?, category_id = ?, summary = ?, image_url = ?, image_alt = ?,
        content_json = ?, references_json = ?, sort_order = ?, is_published = ?
       WHERE id = ?`,
      [
        b.title ?? cur.title,
        b.section_type ?? cur.section_type,
        b.category_id !== undefined ? (b.category_id || null) : cur.category_id,
        b.summary ?? cur.summary,
        b.image_url !== undefined ? b.image_url : cur.image_url,
        b.image_alt !== undefined ? b.image_alt : cur.image_alt,
        b.content_json !== undefined ? JSON.stringify(b.content_json) : (typeof cur.content_json === 'string' ? cur.content_json : JSON.stringify(cur.content_json)),
        b.references_json !== undefined ? JSON.stringify(b.references_json) : (typeof cur.references_json === 'string' ? cur.references_json : JSON.stringify(cur.references_json)),
        b.sort_order !== undefined ? Number(b.sort_order) : cur.sort_order,
        b.is_published !== undefined ? (b.is_published ? 1 : 0) : cur.is_published,
        id
      ]
    );

    res.json({ message: 'Article updated.' });
  } catch (err) {
    next(err);
  }
}

async function deleteArticle(req, res, next) {
  try {
    const result = await db.query('DELETE FROM articles WHERE id = ?', [Number(req.params.id)]);
    if (!result.affectedRows) {
      return res.status(404).json({ error: 'Article not found.' });
    }
    res.json({ message: 'Article deleted.' });
  } catch (err) {
    next(err);
  }
}

module.exports = { listArticles, getArticleBySlug, createArticle, updateArticle, deleteArticle };
