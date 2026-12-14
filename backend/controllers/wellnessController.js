const db = require('../config/db');

function parseExtra(val) {
  if (!val) return null;
  if (typeof val === 'object') return val;
  try {
    return JSON.parse(val);
  } catch {
    return null;
  }
}

async function listResources(req, res, next) {
  try {
    const { type, includeInactive } = req.query;
    const conditions = [];
    const params = [];

    if (includeInactive !== 'true') {
      conditions.push('is_active = 1');
    }
    if (type && type !== 'all') {
      conditions.push('resource_type = ?');
      params.push(type);
    }

    const where = conditions.length ? `WHERE ${conditions.join(' AND ')}` : '';
    const rows = await db.query(
      `SELECT * FROM wellness_resources ${where} ORDER BY resource_type ASC, sort_order ASC, id ASC`,
      params
    );
    const resources = rows.map((r) => ({ ...r, extra_json: parseExtra(r.extra_json) }));
    res.json({ resources });
  } catch (err) {
    next(err);
  }
}

async function getDailyTip(req, res, next) {
  try {
    const rows = await db.query(
      "SELECT * FROM wellness_resources WHERE resource_type = 'daily_tip' AND is_active = 1 ORDER BY sort_order ASC, id ASC"
    );
    if (!rows.length) {
      return res.json({ tip: null, tips: [] });
    }
    const dayIndex = Math.floor(Date.now() / (1000 * 60 * 60 * 24)) % rows.length;
    res.json({ tip: rows[dayIndex], tips: rows });
  } catch (err) {
    next(err);
  }
}

async function createResource(req, res, next) {
  try {
    const { resource_type, title, content, extra_json, file_url, sort_order, is_active } = req.body;
    const result = await db.query(
      `INSERT INTO wellness_resources (resource_type, title, content, extra_json, file_url, sort_order, is_active)
       VALUES (?, ?, ?, ?, ?, ?, ?)`,
      [
        resource_type,
        title,
        content,
        extra_json ? JSON.stringify(extra_json) : null,
        file_url || null,
        Number(sort_order || 0),
        is_active === false ? 0 : 1
      ]
    );
    res.status(201).json({ id: result.insertId, message: 'Wellness resource created.' });
  } catch (err) {
    next(err);
  }
}

async function updateResource(req, res, next) {
  try {
    const id = Number(req.params.id);
    const existing = await db.query('SELECT * FROM wellness_resources WHERE id = ? LIMIT 1', [id]);
    if (!existing.length) {
      return res.status(404).json({ error: 'Resource not found.' });
    }
    const cur = existing[0];
    const b = req.body;

    await db.query(
      `UPDATE wellness_resources SET
        resource_type = ?, title = ?, content = ?, extra_json = ?, file_url = ?, sort_order = ?, is_active = ?
       WHERE id = ?`,
      [
        b.resource_type ?? cur.resource_type,
        b.title ?? cur.title,
        b.content ?? cur.content,
        b.extra_json !== undefined ? JSON.stringify(b.extra_json) : (cur.extra_json ? (typeof cur.extra_json === 'string' ? cur.extra_json : JSON.stringify(cur.extra_json)) : null),
        b.file_url !== undefined ? b.file_url : cur.file_url,
        b.sort_order !== undefined ? Number(b.sort_order) : cur.sort_order,
        b.is_active !== undefined ? (b.is_active ? 1 : 0) : cur.is_active,
        id
      ]
    );
    res.json({ message: 'Wellness resource updated.' });
  } catch (err) {
    next(err);
  }
}

async function deleteResource(req, res, next) {
  try {
    const result = await db.query('DELETE FROM wellness_resources WHERE id = ?', [Number(req.params.id)]);
    if (!result.affectedRows) {
      return res.status(404).json({ error: 'Resource not found.' });
    }
    res.json({ message: 'Wellness resource deleted.' });
  } catch (err) {
    next(err);
  }
}

module.exports = { listResources, getDailyTip, createResource, updateResource, deleteResource };
