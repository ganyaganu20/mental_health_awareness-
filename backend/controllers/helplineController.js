const db = require('../config/db');

async function listHelplines(req, res, next) {
  try {
    const { q, state, language, category, status } = req.query;
    const conditions = [];
    const params = [];

    if (q && q.trim()) {
      const term = `%${q.trim()}%`;
      conditions.push(
        '(h.organization_name LIKE ? OR h.phone_number LIKE ? OR h.alternate_phone LIKE ? OR h.state_location LIKE ? OR h.city LIKE ? OR h.languages LIKE ? OR h.support_type LIKE ?)'
      );
      params.push(term, term, term, term, term, term, term);
    }

    if (state && state !== 'all') {
      conditions.push('(h.state_location LIKE ? OR h.state_location LIKE ?)');
      params.push(`%${state}%`, '%Pan-India%');
    }

    if (language && language !== 'all') {
      conditions.push('(h.languages LIKE ? OR h.languages LIKE ?)');
      params.push(`%${language}%`, '%20%');
    }

    if (category && category !== 'all') {
      conditions.push('(c.slug = ? OR h.support_type LIKE ?)');
      params.push(category, `%${category}%`);
    }

    if (status && status !== 'all') {
      conditions.push('h.verification_status = ?');
      params.push(status);
    }

    const whereClause = conditions.length ? `WHERE ${conditions.join(' AND ')}` : '';
    const sql = `
      SELECT h.*, c.slug AS category_slug, c.name AS category_name
      FROM helplines h
      LEFT JOIN categories c ON h.category_id = c.id
      ${whereClause}
      ORDER BY h.is_sample ASC,
               CASE h.verification_status WHEN 'verified' THEN 1 WHEN 'pending' THEN 2 ELSE 3 END,
               h.id ASC
    `;

    const rows = await db.query(sql, params);
    res.json({ helplines: rows });
  } catch (err) {
    next(err);
  }
}

async function getHelplineById(req, res, next) {
  try {
    const id = Number(req.params.id);
    const rows = await db.query(
      `SELECT h.*, c.slug AS category_slug, c.name AS category_name
       FROM helplines h
       LEFT JOIN categories c ON h.category_id = c.id
       WHERE h.id = ? LIMIT 1`,
      [id]
    );

    if (!rows.length) {
      return res.status(404).json({ error: 'Helpline record not found.' });
    }

    const logs = await db.query(
      `SELECT vl.*, a.username AS admin_username, a.full_name AS admin_name
       FROM verification_logs vl
       LEFT JOIN admins a ON vl.admin_id = a.id
       WHERE vl.helpline_id = ?
       ORDER BY vl.verified_on DESC, vl.id DESC`,
      [id]
    );

    res.json({ helpline: rows[0], verification_logs: logs });
  } catch (err) {
    next(err);
  }
}

async function getNeedsReverification(req, res, next) {
  try {
    const rows = await db.query(
      `SELECT h.*, c.name AS category_name
       FROM helplines h
       LEFT JOIN categories c ON h.category_id = c.id
       WHERE h.verification_status IN ('pending', 'outdated')
          OR h.next_reverify_date IS NULL
          OR h.next_reverify_date <= DATE('now')
       ORDER BY CASE h.verification_status WHEN 'outdated' THEN 1 WHEN 'pending' THEN 2 ELSE 3 END,
                h.next_reverify_date ASC`
    );
    res.json({ helplines: rows });
  } catch (err) {
    next(err);
  }
}

async function createHelpline(req, res, next) {
  try {
    const {
      organization_name,
      phone_number,
      alternate_phone,
      state_location,
      city,
      languages,
      category_id,
      support_type,
      operating_hours,
      is_toll_free,
      official_website,
      official_source_url,
      description,
      verification_status,
      last_verified_date,
      next_reverify_date,
      verification_notes,
      is_sample
    } = req.body;

    const status = verification_status || 'pending';
    const verifiedDate =
      status === 'verified'
        ? last_verified_date || new Date().toISOString().slice(0, 10)
        : last_verified_date || null;

    const helplineId = await db.transaction(async (tx) => {
      const result = await tx.query(
        `INSERT INTO helplines (
          organization_name, phone_number, alternate_phone, state_location, city,
          languages, category_id, support_type, operating_hours, is_toll_free,
          official_website, official_source_url, description, verification_status,
          last_verified_date, next_reverify_date, verified_by_admin_id, is_sample
        ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`,
        [
          organization_name,
          phone_number,
          alternate_phone || null,
          state_location || 'Pan-India',
          city || null,
          languages,
          category_id || null,
          support_type,
          operating_hours || 'Check official source',
          is_toll_free ? 1 : 0,
          official_website || official_source_url,
          official_source_url,
          description || null,
          status,
          verifiedDate,
          next_reverify_date || null,
          req.admin.id,
          is_sample ? 1 : 0
        ]
      );

      await tx.query(
        `INSERT INTO verification_logs (helpline_id, admin_id, previous_status, new_status, source_checked, verification_notes, verified_on)
         VALUES (?, ?, NULL, ?, ?, ?, ?)`,
        [
          result.insertId,
          req.admin.id,
          status,
          official_source_url,
          verification_notes || `Record created with status ${status}.`,
          verifiedDate || new Date().toISOString().slice(0, 10)
        ]
      );

      return result.insertId;
    });

    res.status(201).json({ id: helplineId, message: 'Helpline created and logged in TrustTrack.' });
  } catch (err) {
    next(err);
  }
}

async function updateHelpline(req, res, next) {
  try {
    const id = Number(req.params.id);
    const existing = await db.query('SELECT * FROM helplines WHERE id = ? LIMIT 1', [id]);
    if (!existing.length) {
      return res.status(404).json({ error: 'Helpline record not found.' });
    }

    const current = existing[0];
    const b = req.body;

    await db.query(
      `UPDATE helplines SET
        organization_name = ?, phone_number = ?, alternate_phone = ?, state_location = ?, city = ?,
        languages = ?, category_id = ?, support_type = ?, operating_hours = ?, is_toll_free = ?,
        official_website = ?, official_source_url = ?, description = ?, is_sample = ?, updated_at = DATETIME('now')
       WHERE id = ?`,
      [
        b.organization_name ?? current.organization_name,
        b.phone_number ?? current.phone_number,
        b.alternate_phone !== undefined ? (b.alternate_phone || null) : current.alternate_phone,
        b.state_location ?? current.state_location,
        b.city !== undefined ? (b.city || null) : current.city,
        b.languages ?? current.languages,
        b.category_id !== undefined ? (b.category_id || null) : current.category_id,
        b.support_type ?? current.support_type,
        b.operating_hours ?? current.operating_hours,
        b.is_toll_free !== undefined ? (b.is_toll_free ? 1 : 0) : current.is_toll_free,
        b.official_website ?? current.official_website,
        b.official_source_url ?? current.official_source_url,
        b.description !== undefined ? b.description : current.description,
        b.is_sample !== undefined ? (b.is_sample ? 1 : 0) : current.is_sample,
        id
      ]
    );

    res.json({ message: 'Helpline updated successfully.' });
  } catch (err) {
    next(err);
  }
}

async function verifyHelpline(req, res, next) {
  try {
    const id = Number(req.params.id);
    const {
      verification_status,
      official_source_url,
      verification_notes,
      verified_on,
      next_reverify_date
    } = req.body;

    const existing = await db.query(
      'SELECT id, verification_status, official_source_url FROM helplines WHERE id = ? LIMIT 1',
      [id]
    );
    if (!existing.length) {
      return res.status(404).json({ error: 'Helpline record not found.' });
    }

    const prevStatus = existing[0].verification_status;
    const checkDate = verified_on || new Date().toISOString().slice(0, 10);
    const sourceChecked = official_source_url || existing[0].official_source_url;

    let nextDate = next_reverify_date;
    if (!nextDate && verification_status === 'verified') {
      const d = new Date(checkDate);
      d.setDate(d.getDate() + 90);
      nextDate = d.toISOString().slice(0, 10);
    }

    await db.transaction(async (tx) => {
      await tx.query(
        `UPDATE helplines SET
          verification_status = ?,
          official_source_url = ?,
          last_verified_date = ?,
          next_reverify_date = ?,
          verified_by_admin_id = ?,
          updated_at = DATETIME('now')
         WHERE id = ?`,
        [verification_status, sourceChecked, checkDate, nextDate || null, req.admin.id, id]
      );

      await tx.query(
        `INSERT INTO verification_logs (helpline_id, admin_id, previous_status, new_status, source_checked, verification_notes, verified_on)
         VALUES (?, ?, ?, ?, ?, ?, ?)`,
        [id, req.admin.id, prevStatus, verification_status, sourceChecked, verification_notes, checkDate]
      );
    });

    res.json({ message: 'TrustTrack verification updated and logged.' });
  } catch (err) {
    next(err);
  }
}

async function deleteHelpline(req, res, next) {
  try {
    const id = Number(req.params.id);
    const result = await db.query('DELETE FROM helplines WHERE id = ?', [id]);
    if (!result.affectedRows) {
      return res.status(404).json({ error: 'Helpline record not found.' });
    }
    res.json({ message: 'Helpline deleted.' });
  } catch (err) {
    next(err);
  }
}

module.exports = {
  listHelplines,
  getHelplineById,
  getNeedsReverification,
  createHelpline,
  updateHelpline,
  verifyHelpline,
  deleteHelpline
};
