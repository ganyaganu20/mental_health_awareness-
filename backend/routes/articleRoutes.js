const express = require('express');
const { body, param } = require('express-validator');
const articleController = require('../controllers/articleController');
const { requireAdmin } = require('../middleware/auth');
const { handleValidation } = require('../middleware/validate');

const router = express.Router();

router.get('/', articleController.listArticles);
router.get('/:slug', articleController.getArticleBySlug);

router.post(
  '/',
  requireAdmin,
  [
    body('slug').trim().notEmpty().matches(/^[a-z0-9-]+$/).withMessage('Slug must be lowercase letters, numbers, and hyphens.'),
    body('title').trim().notEmpty().withMessage('Title is required.'),
    body('section_type').isIn(['understand', 'everyone', 'awareness_guide']).withMessage('Invalid section type.'),
    body('summary').trim().notEmpty().withMessage('Summary is required.')
  ],
  handleValidation,
  articleController.createArticle
);

router.put('/:id', requireAdmin, [param('id').isInt({ min: 1 })], handleValidation, articleController.updateArticle);
router.delete('/:id', requireAdmin, [param('id').isInt({ min: 1 })], handleValidation, articleController.deleteArticle);

module.exports = router;
