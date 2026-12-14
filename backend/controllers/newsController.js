const db = require('../config/db');

async function listNews(req, res, next) {
  try {
    const { tag, q } = req.query;
    const conditions = [];
    const params = [];

    if (tag && tag !== 'all') {
      conditions.push('n.topic_tag = ?');
      params.push(tag);
    }

    if (q && q.trim()) {
      const term = `%${q.trim()}%`;
      conditions.push('(n.headline LIKE ? OR n.summary LIKE ? OR n.source_name LIKE ?)');
      params.push(term, term, term);
    }

    const where = conditions.length ? `WHERE ${conditions.join(' AND ')}` : '';
    const rows = await db.query(
      `SELECT n.*, c.name AS category_name
       FROM news_items n
       LEFT JOIN categories c ON n.category_id = c.id
       ${where}
       ORDER BY n.publication_date DESC, n.id DESC`,
      params
    );

    res.json({ news: rows });
  } catch (err) {
    next(err);
  }
}

async function createNews(req, res, next) {
  try {
    const {
      headline,
      summary,
      category_id,
      topic_tag,
      publication_date,
      source_name,
      source_url,
      image_url,
      image_alt,
      is_featured
    } = req.body;

    const result = await db.query(
      `INSERT INTO news_items (
        headline, summary, category_id, topic_tag, publication_date,
        source_name, source_url, image_url, image_alt, is_featured, created_by_admin_id
      ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`,
      [
        headline,
        summary,
        category_id || null,
        topic_tag,
        publication_date,
        source_name,
        source_url,
        image_url || '/assets/images/community_workshop.png',
        image_alt || headline,
        is_featured ? 1 : 0,
        req.admin.id
      ]
    );

    res.status(201).json({ id: result.insertId, message: 'News item published.' });
  } catch (err) {
    next(err);
  }
}

async function updateNews(req, res, next) {
  try {
    const id = Number(req.params.id);
    const existing = await db.query('SELECT * FROM news_items WHERE id = ? LIMIT 1', [id]);
    if (!existing.length) {
      return res.status(404).json({ error: 'News item not found.' });
    }
    const cur = existing[0];
    const b = req.body;

    await db.query(
      `UPDATE news_items SET
        headline = ?, summary = ?, category_id = ?, topic_tag = ?, publication_date = ?,
        source_name = ?, source_url = ?, image_url = ?, image_alt = ?, is_featured = ?
       WHERE id = ?`,
      [
        b.headline ?? cur.headline,
        b.summary ?? cur.summary,
        b.category_id !== undefined ? (b.category_id || null) : cur.category_id,
        b.topic_tag ?? cur.topic_tag,
        b.publication_date ?? cur.publication_date,
        b.source_name ?? cur.source_name,
        b.source_url ?? cur.source_url,
        b.image_url !== undefined ? b.image_url : cur.image_url,
        b.image_alt !== undefined ? b.image_alt : cur.image_alt,
        b.is_featured !== undefined ? (b.is_featured ? 1 : 0) : cur.is_featured,
        id
      ]
    );

    res.json({ message: 'News item updated.' });
  } catch (err) {
    next(err);
  }
}

async function deleteNews(req, res, next) {
  try {
    const result = await db.query('DELETE FROM news_items WHERE id = ?', [Number(req.params.id)]);
    if (!result.affectedRows) {
      return res.status(404).json({ error: 'News item not found.' });
    }
    res.json({ message: 'News item deleted.' });
  } catch (err) {
    next(err);
  }
}

module.exports = { listNews, createNews, updateNews, deleteNews };
