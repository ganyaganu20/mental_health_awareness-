const express = require('express');
const { body, param } = require('express-validator');
const faqController = require('../controllers/faqController');
const { requireAdmin } = require('../middleware/auth');
const { handleValidation } = require('../middleware/validate');

const router = express.Router();

router.get('/', faqController.listFaqs);

router.post(
  '/',
  requireAdmin,
  [
    body('question').trim().notEmpty().withMessage('Question is required.'),
    body('answer').trim().notEmpty().withMessage('Answer is required.')
  ],
  handleValidation,
  faqController.createFaq
);

router.put('/:id', requireAdmin, [param('id').isInt({ min: 1 })], handleValidation, faqController.updateFaq);
router.delete('/:id', requireAdmin, [param('id').isInt({ min: 1 })], handleValidation, faqController.deleteFaq);

module.exports = router;
