const express = require('express');
const path = require('path');
const cors = require('cors');
const helmet = require('helmet');
const dotenv = require('dotenv');

dotenv.config({ path: path.join(__dirname, '.env') });

const db = require('./config/db');
const authRoutes = require('./routes/authRoutes');
const helplineRoutes = require('./routes/helplineRoutes');
const articleRoutes = require('./routes/articleRoutes');
const newsRoutes = require('./routes/newsRoutes');
const activityRoutes = require('./routes/activityRoutes');
const faqRoutes = require('./routes/faqRoutes');
const wellnessRoutes = require('./routes/wellnessRoutes');
const translationRoutes = require('./routes/translationRoutes');
const adminRoutes = require('./routes/adminRoutes');

const app = express();
const PORT = Number(process.env.PORT || 5000);

app.use(
  helmet({
    contentSecurityPolicy: false,
    crossOriginEmbedderPolicy: false
  })
);
app.use(cors());
app.use(express.json({ limit: '2mb' }));
app.use(express.urlencoded({ extended: true }));

// Static assets: uploaded media and complete frontend
app.use('/uploads', express.static(path.join(__dirname, 'uploads')));
app.use(express.static(path.join(__dirname, '..', 'frontend')));

// Health check
app.get('/api/health', async (_req, res) => {
  try {
    await db.testConnection();
    res.json({ status: 'ok', database: 'connected', project: 'ELEVATE – CIT Gubbi' });
  } catch (err) {
    res.status(503).json({ status: 'degraded', database: 'disconnected', message: 'Database unavailable' });
  }
});

// REST API routes
app.use('/api/auth', authRoutes);
app.use('/api/helplines', helplineRoutes);
app.use('/api/articles', articleRoutes);
app.use('/api/news', newsRoutes);
app.use('/api/activities', activityRoutes);
app.use('/api/faqs', faqRoutes);
app.use('/api/wellness', wellnessRoutes);
app.use('/api/translations', translationRoutes);
app.use('/api/admin', adminRoutes);

// 404 for unknown API paths
app.use('/api', (_req, res) => {
  res.status(404).json({ error: 'API endpoint not found.' });
});

// Error handler
app.use((err, _req, res, _next) => {
  if (err && err.message && err.message.startsWith('Unsupported file type')) {
    return res.status(400).json({ error: err.message });
  }
  if (err && (err.code === 'ER_DUP_ENTRY' || String(err.message || '').includes('UNIQUE constraint failed'))) {
    return res.status(409).json({ error: 'A record with this unique identifier already exists.' });
  }
  console.error('[ELEVATE Server Error]', err);
  res.status(err.status || 500).json({
    error: err.status ? err.message : 'An unexpected server error occurred.'
  });
});

if (require.main === module) {
  app.listen(PORT, () => {
    console.log(`ELEVATE server running at http://localhost:${PORT}`);
  });
}

module.exports = app;
