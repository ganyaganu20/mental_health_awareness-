const express = require('express');
const adminController = require('../controllers/adminController');
const { requireAdmin } = require('../middleware/auth');
const { upload } = require('../middleware/upload');

const router = express.Router();

router.get('/stats', requireAdmin, adminController.getDashboardStats);
router.get('/categories', adminController.listCategories);
router.post('/upload', requireAdmin, upload.single('file'), adminController.uploadMedia);

module.exports = router;
