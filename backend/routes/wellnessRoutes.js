const express = require('express');
const { body, param } = require('express-validator');
const wellnessController = require('../controllers/wellnessController');
const { requireAdmin } = require('../middleware/auth');
const { handleValidation } = require('../middleware/validate');

const router = express.Router();

const allowedTypes = [
  'daily_tip',
  'affirmation',
  'little_act',
  'kindness_act',
  'myth_fact',
  'glossary',
  'poster',
  'guide',
  'video_config'
];

router.get('/', wellnessController.listResources);
router.get('/daily-tip', wellnessController.getDailyTip);

router.post(
  '/',
  requireAdmin,
  [
    body('resource_type').isIn(allowedTypes).withMessage('Invalid resource type.'),
    body('title').trim().notEmpty().withMessage('Title is required.'),
    body('content').trim().notEmpty().withMessage('Content is required.')
  ],
  handleValidation,
  wellnessController.createResource
);

router.put('/:id', requireAdmin, [param('id').isInt({ min: 1 })], handleValidation, wellnessController.updateResource);
router.delete('/:id', requireAdmin, [param('id').isInt({ min: 1 })], handleValidation, wellnessController.deleteResource);

module.exports = router;
