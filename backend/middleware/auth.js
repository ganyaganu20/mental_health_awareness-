const jwt = require('jsonwebtoken');
const db = require('../config/db');

function getJwtSecret() {
  return process.env.JWT_SECRET || 'elevate_dev_fallback_secret_change_in_env';
}

async function requireAdmin(req, res, next) {
  try {
    const authHeader = req.headers.authorization || '';
    if (!authHeader.startsWith('Bearer ')) {
      return res.status(401).json({ error: 'Authentication required. Please log in as admin.' });
    }

    const token = authHeader.slice(7).trim();
    if (!token) {
      return res.status(401).json({ error: 'Missing authentication token.' });
    }

    const decoded = jwt.verify(token, getJwtSecret());
    const rows = await db.query(
      'SELECT id, username, email, full_name, role, is_active FROM admins WHERE id = ? LIMIT 1',
      [decoded.id]
    );

    if (!rows.length || !rows[0].is_active) {
      return res.status(403).json({ error: 'Admin account is inactive or no longer exists.' });
    }

    req.admin = rows[0];
    next();
  } catch (err) {
    if (err.name === 'TokenExpiredError') {
      return res.status(401).json({ error: 'Session expired. Please log in again.' });
    }
    if (err.name === 'JsonWebTokenError') {
      return res.status(401).json({ error: 'Invalid authentication token.' });
    }
    next(err);
  }
}

module.exports = { requireAdmin, getJwtSecret };
