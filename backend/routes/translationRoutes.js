const express = require('express');
const { body, param } = require('express-validator');
const translationController = require('../controllers/translationController');
const { requireAdmin } = require('../middleware/auth');
const { handleValidation } = require('../middleware/validate');

const router = express.Router();

router.get('/', translationController.getTranslationsByLang);
router.get('/all', requireAdmin, translationController.listAllTranslations);

router.post(
  '/',
  requireAdmin,
  [
    body('translation_key').trim().notEmpty().withMessage('Translation key is required.'),
    body('lang_code').isIn(['en', 'kn', 'hi', 'te', 'ta', 'ml']).withMessage('Unsupported language code.'),
    body('translated_text').trim().notEmpty().withMessage('Translated text is required.')
  ],
  handleValidation,
  translationController.upsertTranslation
);

router.delete('/:id', requireAdmin, [param('id').isInt({ min: 1 })], handleValidation, translationController.deleteTranslation);

module.exports = router;
