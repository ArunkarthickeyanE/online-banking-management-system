const express = require('express');
const router = express.Router();
const { getNotifications, markAsRead, markAllAsRead } = require('../controllers/notificationController');
const { protect } = require('../middleware/auth');
const { requireRole } = require('../middleware/role');

router.get('/', protect, requireRole('customer'), getNotifications);
router.put('/read-all', protect, requireRole('customer'), markAllAsRead);
router.put('/:id/read', protect, requireRole('customer'), markAsRead);

module.exports = router;
