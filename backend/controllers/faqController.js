const db = require('../config/db');

async function listFaqs(req, res, next) {
  try {
    const { topic } = req.query;
    const conditions = ['is_published = 1'];
    const params = [];
    if (topic && topic !== 'all') {
      conditions.push('topic_slug = ?');
      params.push(topic);
    }
    const rows = await db.query(
      `SELECT * FROM faqs WHERE ${conditions.join(' AND ')} ORDER BY sort_order ASC, id ASC`,
      params
    );
    res.json({ faqs: rows });
  } catch (err) {
    next(err);
  }
}

async function createFaq(req, res, next) {
  try {
    const { topic_slug, question, answer, sort_order, is_published } = req.body;
    const result = await db.query(
      'INSERT INTO faqs (topic_slug, question, answer, sort_order, is_published) VALUES (?, ?, ?, ?, ?)',
      [topic_slug || 'general', question, answer, Number(sort_order || 0), is_published === false ? 0 : 1]
    );
    res.status(201).json({ id: result.insertId, message: 'FAQ created.' });
  } catch (err) {
    next(err);
  }
}

async function updateFaq(req, res, next) {
  try {
    const id = Number(req.params.id);
    const existing = await db.query('SELECT * FROM faqs WHERE id = ? LIMIT 1', [id]);
    if (!existing.length) {
      return res.status(404).json({ error: 'FAQ not found.' });
    }
    const cur = existing[0];
    const b = req.body;

    await db.query(
      'UPDATE faqs SET topic_slug = ?, question = ?, answer = ?, sort_order = ?, is_published = ? WHERE id = ?',
      [
        b.topic_slug ?? cur.topic_slug,
        b.question ?? cur.question,
        b.answer ?? cur.answer,
        b.sort_order !== undefined ? Number(b.sort_order) : cur.sort_order,
        b.is_published !== undefined ? (b.is_published ? 1 : 0) : cur.is_published,
        id
      ]
    );
    res.json({ message: 'FAQ updated.' });
  } catch (err) {
    next(err);
  }
}

async function deleteFaq(req, res, next) {
  try {
    const result = await db.query('DELETE FROM faqs WHERE id = ?', [Number(req.params.id)]);
    if (!result.affectedRows) {
      return res.status(404).json({ error: 'FAQ not found.' });
    }
    res.json({ message: 'FAQ deleted.' });
  } catch (err) {
    next(err);
  }
}

module.exports = { listFaqs, createFaq, updateFaq, deleteFaq };
