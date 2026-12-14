const express = require('express');
const { body, param } = require('express-validator');
const helplineController = require('../controllers/helplineController');
const { requireAdmin } = require('../middleware/auth');
const { handleValidation } = require('../middleware/validate');

const router = express.Router();

router.get('/', helplineController.listHelplines);
router.get('/trusttrack/reverification', requireAdmin, helplineController.getNeedsReverification);
router.get('/:id', [param('id').isInt({ min: 1 })], handleValidation, helplineController.getHelplineById);

router.post(
  '/',
  requireAdmin,
  [
    body('organization_name').trim().notEmpty().withMessage('Organization name is required.'),
    body('phone_number').trim().notEmpty().withMessage('Phone number is required.'),
    body('languages').trim().notEmpty().withMessage('Languages are required.'),
    body('support_type').trim().notEmpty().withMessage('Support type is required.'),
    body('official_source_url').trim().isURL().withMessage('A valid official source URL is required.'),
    body('verification_status').optional().isIn(['verified', 'pending', 'outdated'])
  ],
  handleValidation,
  helplineController.createHelpline
);

router.put(
  '/:id',
  requireAdmin,
  [
    param('id').isInt({ min: 1 }),
    body('official_source_url').optional().isURL().withMessage('Valid official source URL required.')
  ],
  handleValidation,
  helplineController.updateHelpline
);

router.post(
  '/:id/verify',
  requireAdmin,
  [
    param('id').isInt({ min: 1 }),
    body('verification_status').isIn(['verified', 'pending', 'outdated']).withMessage('Valid status required.'),
    body('verification_notes').trim().notEmpty().withMessage('Verification notes are required.'),
    body('official_source_url').optional().isURL().withMessage('Valid official source URL required.')
  ],
  handleValidation,
  helplineController.verifyHelpline
);

router.delete('/:id', requireAdmin, [param('id').isInt({ min: 1 })], handleValidation, helplineController.deleteHelpline);

module.exports = router;
