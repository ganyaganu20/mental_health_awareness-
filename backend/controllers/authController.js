const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const db = require('../config/db');
const { getJwtSecret } = require('../middleware/auth');

async function login(req, res, next) {
  try {
    const { username, password } = req.body;
    const rows = await db.query(
      'SELECT id, username, email, password_hash, full_name, role, is_active FROM admins WHERE (username = ? OR email = ?) LIMIT 1',
      [username, username]
    );

    if (!rows.length) {
      return res.status(401).json({ error: 'Invalid username or password.' });
    }

    const admin = rows[0];
    if (!admin.is_active) {
      return res.status(403).json({ error: 'This admin account has been deactivated.' });
    }

    const passwordMatches = await bcrypt.compare(password, admin.password_hash);
    if (!passwordMatches) {
      return res.status(401).json({ error: 'Invalid username or password.' });
    }

    await db.query("UPDATE admins SET last_login_at = DATETIME('now') WHERE id = ?", [admin.id]);

    const token = jwt.sign(
      { id: admin.id, username: admin.username, role: admin.role },
      getJwtSecret(),
      { expiresIn: process.env.JWT_EXPIRES_IN || '8h' }
    );

    res.json({
      token,
      admin: {
        id: admin.id,
        username: admin.username,
        email: admin.email,
        full_name: admin.full_name,
        role: admin.role
      }
    });
  } catch (err) {
    next(err);
  }
}

async function me(req, res) {
  res.json({ admin: req.admin });
}

async function changePassword(req, res, next) {
  try {
    const { currentPassword, newPassword } = req.body;
    const rows = await db.query('SELECT password_hash FROM admins WHERE id = ? LIMIT 1', [req.admin.id]);
    if (!rows.length) {
      return res.status(404).json({ error: 'Admin account not found.' });
    }

    const valid = await bcrypt.compare(currentPassword, rows[0].password_hash);
    if (!valid) {
      return res.status(400).json({ error: 'Current password is incorrect.' });
    }

    const newHash = await bcrypt.hash(newPassword, 12);
    await db.query('UPDATE admins SET password_hash = ? WHERE id = ?', [newHash, req.admin.id]);
    res.json({ message: 'Password updated successfully.' });
  } catch (err) {
    next(err);
  }
}

module.exports = { login, me, changePassword };
