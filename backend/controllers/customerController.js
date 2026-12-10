const User = require('../models/User');
const Customer = require('../models/Customer');
const bcrypt = require('bcryptjs');
const AuditService = require('../services/auditService');

// @desc    Get Customer Profile
// @route   GET /api/customers/profile
exports.getProfile = async (req, res) => {
  try {
    const customer = await Customer.findOne({ userId: req.user._id }).populate('userId', '-password');
    if (!customer) {
      return res.status(404).json({ success: false, message: 'Customer record not found' });
    }
    res.json({
      success: true,
      profile: {
        customerId: customer.customerId,
        name: customer.userId.name,
        email: customer.userId.email,
        phone: customer.userId.phone,
        address: customer.userId.address,
        accountNumbers: customer.accountNumbers,
        status: customer.status,
        createdAt: customer.createdAt
      }
    });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

// @desc    Update Profile Details
// @route   PUT /api/customers/profile
exports.updateProfile = async (req, res) => {
  try {
    const { name, phone, address } = req.body;
    const user = await User.findById(req.user._id);

    if (!user) {
      return res.status(404).json({ success: false, message: 'User not found' });
    }

    if (name) user.name = name;
    if (phone) user.phone = phone;
    if (address !== undefined) user.address = address;

    await user.save();

    await AuditService.log(req.user._id, 'UPDATE_PROFILE', 'Updated profile information.');

    res.json({
      success: true,
      message: 'Profile updated successfully',
      user: {
        name: user.name,
        email: user.email,
        phone: user.phone,
        address: user.address
      }
    });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

// @desc    Change Password
// @route   POST /api/customers/change-password
exports.changePassword = async (req, res) => {
  try {
    const { currentPassword, newPassword } = req.body;
    if (!currentPassword || !newPassword) {
      return res.status(400).json({ success: false, message: 'Please provide current and new password' });
    }

    const user = await User.findById(req.user._id);
    const isMatch = await user.matchPassword(currentPassword);

    if (!isMatch) {
      return res.status(400).json({ success: false, message: 'Current password is incorrect' });
    }

    user.password = newPassword;
    await user.save();

    await AuditService.log(req.user._id, 'CHANGE_PASSWORD', 'Password updated successfully.');

    res.json({ success: true, message: 'Your password was changed successfully.' });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};
