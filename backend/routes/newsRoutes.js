const express = require('express');
const { body, param } = require('express-validator');
const newsController = require('../controllers/newsController');
const { requireAdmin } = require('../middleware/auth');
const { handleValidation } = require('../middleware/validate');

const router = express.Router();

router.get('/', newsController.listNews);

router.post(
  '/',
  requireAdmin,
  [
    body('headline').trim().notEmpty().withMessage('Headline is required.'),
    body('summary').trim().notEmpty().withMessage('Summary is required.'),
    body('topic_tag').trim().notEmpty().withMessage('Topic tag is required.'),
    body('publication_date').isISO8601().withMessage('Valid publication date (YYYY-MM-DD) is required.'),
    body('source_name').trim().notEmpty().withMessage('Source name is required.'),
    body('source_url').trim().isURL().withMessage('Valid original source URL is required.')
  ],
  handleValidation,
  newsController.createNews
);

router.put('/:id', requireAdmin, [param('id').isInt({ min: 1 })], handleValidation, newsController.updateNews);
router.delete('/:id', requireAdmin, [param('id').isInt({ min: 1 })], handleValidation, newsController.deleteNews);

module.exports = router;
