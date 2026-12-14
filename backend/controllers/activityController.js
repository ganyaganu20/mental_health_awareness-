const db = require('../config/db');

async function listActivities(req, res, next) {
  try {
    const { type, includeUnpublished } = req.query;
    const conditions = [];
    const params = [];

    if (includeUnpublished !== 'true') {
      conditions.push('is_published = 1');
    }
    if (type && type !== 'all') {
      conditions.push('activity_type = ?');
      params.push(type);
    }

    const where = conditions.length ? `WHERE ${conditions.join(' AND ')}` : '';
    const rows = await db.query(
      `SELECT * FROM activities ${where} ORDER BY event_date DESC, id DESC`,
      params
    );
    res.json({ activities: rows });
  } catch (err) {
    next(err);
  }
}

async function createActivity(req, res, next) {
  try {
    const {
      title,
      activity_type,
      category_id,
      event_date,
      location,
      summary,
      details,
      image_url,
      image_alt,
      is_sample,
      is_published
    } = req.body;

    const result = await db.query(
      `INSERT INTO activities (
        title, activity_type, category_id, event_date, location, summary, details,
        image_url, image_alt, is_sample, is_published, created_by_admin_id
      ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`,
      [
        title,
        activity_type,
        category_id || null,
        event_date || null,
        location || null,
        summary,
        details || null,
        image_url || '/assets/images/community_workshop.png',
        image_alt || title,
        is_sample ? 1 : 0,
        is_published === false ? 0 : 1,
        req.admin.id
      ]
    );

    res.status(201).json({ id: result.insertId, message: 'Activity created.' });
  } catch (err) {
    next(err);
  }
}

async function updateActivity(req, res, next) {
  try {
    const id = Number(req.params.id);
    const existing = await db.query('SELECT * FROM activities WHERE id = ? LIMIT 1', [id]);
    if (!existing.length) {
      return res.status(404).json({ error: 'Activity not found.' });
    }
    const cur = existing[0];
    const b = req.body;

    await db.query(
      `UPDATE activities SET
        title = ?, activity_type = ?, event_date = ?, location = ?, summary = ?, details = ?,
        image_url = ?, image_alt = ?, is_sample = ?, is_published = ?
       WHERE id = ?`,
      [
        b.title ?? cur.title,
        b.activity_type ?? cur.activity_type,
        b.event_date !== undefined ? (b.event_date || null) : cur.event_date,
        b.location !== undefined ? b.location : cur.location,
        b.summary ?? cur.summary,
        b.details !== undefined ? b.details : cur.details,
        b.image_url !== undefined ? b.image_url : cur.image_url,
        b.image_alt !== undefined ? b.image_alt : cur.image_alt,
        b.is_sample !== undefined ? (b.is_sample ? 1 : 0) : cur.is_sample,
        b.is_published !== undefined ? (b.is_published ? 1 : 0) : cur.is_published,
        id
      ]
    );

    res.json({ message: 'Activity updated.' });
  } catch (err) {
    next(err);
  }
}

async function deleteActivity(req, res, next) {
  try {
    const result = await db.query('DELETE FROM activities WHERE id = ?', [Number(req.params.id)]);
    if (!result.affectedRows) {
      return res.status(404).json({ error: 'Activity not found.' });
    }
    res.json({ message: 'Activity deleted.' });
  } catch (err) {
    next(err);
  }
}

module.exports = { listActivities, createActivity, updateActivity, deleteActivity };
