const db = require('../config/db');

async function getDashboardStats(req, res, next) {
  try {
    const [helplineStats] = await db.query(`
      SELECT
        COUNT(*) AS total_helplines,
        SUM(CASE WHEN verification_status = 'verified' THEN 1 ELSE 0 END) AS verified_count,
        SUM(CASE WHEN verification_status = 'pending' THEN 1 ELSE 0 END) AS pending_count,
        SUM(CASE WHEN verification_status = 'outdated' THEN 1 ELSE 0 END) AS outdated_count,
        SUM(CASE WHEN next_reverify_date IS NULL OR next_reverify_date <= DATE('now') THEN 1 ELSE 0 END) AS due_reverify_count
      FROM helplines
    `);
    const [newsCount] = await db.query('SELECT COUNT(*) AS count FROM news_items');
    const [articleCount] = await db.query('SELECT COUNT(*) AS count FROM articles');
    const [activityCount] = await db.query('SELECT COUNT(*) AS count FROM activities');
    const [faqCount] = await db.query('SELECT COUNT(*) AS count FROM faqs');
    const [translationCount] = await db.query('SELECT COUNT(*) AS count FROM translations');
    const [logCount] = await db.query('SELECT COUNT(*) AS count FROM verification_logs');

    const recentLogs = await db.query(`
      SELECT vl.*, h.organization_name, a.username AS admin_username
      FROM verification_logs vl
      LEFT JOIN helplines h ON vl.helpline_id = h.id
      LEFT JOIN admins a ON vl.admin_id = a.id
      ORDER BY vl.verified_on DESC, vl.id DESC
      LIMIT 10
    `);

    res.json({
      stats: {
        ...helplineStats,
        news_count: newsCount.count,
        article_count: articleCount.count,
        activity_count: activityCount.count,
        faq_count: faqCount.count,
        translation_count: translationCount.count,
        verification_log_count: logCount.count
      },
      recent_logs: recentLogs
    });
  } catch (err) {
    next(err);
  }
}

async function listCategories(req, res, next) {
  try {
    const rows = await db.query('SELECT * FROM categories ORDER BY module_type ASC, sort_order ASC');
    res.json({ categories: rows });
  } catch (err) {
    next(err);
  }
}

async function uploadMedia(req, res) {
  if (!req.file) {
    return res.status(400).json({ error: 'No file uploaded.' });
  }
  const fileUrl = `/uploads/${req.file.filename}`;
  res.status(201).json({
    message: 'File uploaded successfully.',
    fileUrl,
    originalName: req.file.originalname,
    size: req.file.size
  });
}

module.exports = { getDashboardStats, listCategories, uploadMedia };
