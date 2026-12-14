const express = require('express');
const { body, param } = require('express-validator');
const activityController = require('../controllers/activityController');
const { requireAdmin } = require('../middleware/auth');
const { handleValidation } = require('../middleware/validate');

const router = express.Router();

router.get('/', activityController.listActivities);

router.post(
  '/',
  requireAdmin,
  [
    body('title').trim().notEmpty().withMessage('Title is required.'),
    body('activity_type').isIn(['workshop', 'seminar', 'college_activity', 'outreach', 'story_of_hope', 'poster_campaign', 'educational_event']),
    body('summary').trim().notEmpty().withMessage('Summary is required.')
  ],
  handleValidation,
  activityController.createActivity
);

router.put('/:id', requireAdmin, [param('id').isInt({ min: 1 })], handleValidation, activityController.updateActivity);
router.delete('/:id', requireAdmin, [param('id').isInt({ min: 1 })], handleValidation, activityController.deleteActivity);

module.exports = router;
