const express = require('express');
const router = express.Router();
const { getProfile, updateProfile, changePassword } = require('../controllers/customerController');
const { protect } = require('../middleware/auth');
const { requireRole } = require('../middleware/role');

router.get('/profile', protect, requireRole('customer'), getProfile);
router.put('/profile', protect, requireRole('customer'), updateProfile);
router.post('/change-password', protect, requireRole('customer'), changePassword);

module.exports = router;
