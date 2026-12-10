const jwt = require('jsonwebtoken');
const User = require('../models/User');
const Customer = require('../models/Customer');
const Administrator = require('../models/Administrator');
const BankAccount = require('../models/BankAccount');
const AuditService = require('../services/auditService');

const generateToken = (id) => {
  return jwt.sign({ id }, process.env.JWT_SECRET || 'banking_super_secret_jwt_key_2026', {
    expiresIn: '30d'
  });
};

// @desc    Register a new customer
// @route   POST /api/auth/register
exports.register = async (req, res) => {
  try {
    const { name, email, phone, password, address } = req.body;

    if (!name || !email || !phone || !password) {
      return res.status(400).json({ success: false, message: 'Please provide all required fields' });
    }

    const userExists = await User.findOne({ email });
    if (userExists) {
      return res.status(400).json({ success: false, message: 'User with this email already exists' });
    }

    // Create User
    const user = await User.create({
      name,
      email,
      phone,
      password,
      address: address || '',
      role: 'customer'
    });

    // Create Customer profile
    const customId = 'CUST' + Math.floor(100000 + Math.random() * 900000);
    const accountNumber = '1000' + Math.floor(10000000 + Math.random() * 90000000);

    const customer = await Customer.create({
      userId: user._id,
      customerId: customId,
      accountNumbers: [accountNumber],
      status: 'Active'
    });

    // Create Default Savings Bank Account with initial balance ₹50,000.00
    await BankAccount.create({
      accountNumber,
      customerId: customer._id,
      accountType: 'Savings',
      balance: 50000.0,
      currency: 'INR',
      status: 'Active'
    });

    await AuditService.log(user._id, 'USER_REGISTER', `Customer registered with email ${user.email}`);

    const token = generateToken(user._id);

    return res.status(201).json({
      success: true,
      token,
      user: {
        id: user._id,
        name: user.name,
        email: user.email,
        phone: user.phone,
        role: user.role,
        customerId: customer.customerId,
        accountNumber
      }
    });
  } catch (error) {
    return res.status(500).json({ success: false, message: error.message });
  }
};

// @desc    Auth user & get token
// @route   POST /api/auth/login
exports.login = async (req, res) => {
  try {
    const { email, password } = req.body;

    if (!email || !password) {
      return res.status(400).json({ success: false, message: 'Please provide email and password' });
    }

    const user = await User.findOne({ email });
    if (!user || !(await user.matchPassword(password))) {
      return res.status(401).json({ success: false, message: 'Email or password is incorrect.' });
    }

    let customerInfo = null;
    let adminInfo = null;

    if (user.role === 'customer') {
      customerInfo = await Customer.findOne({ userId: user._id });
      if (customerInfo && customerInfo.status === 'Blocked') {
        return res.status(403).json({ success: false, message: 'Your account has been blocked by administrator.' });
      }
      if (customerInfo) {
        const bAccounts = await BankAccount.find({ customerId: customerInfo._id });
        const allAccs = Array.from(new Set([
          ...(customerInfo.accountNumbers || []),
          ...bAccounts.map((a) => a.accountNumber)
        ]));
        customerInfo.accountNumbers = allAccs;
      }
    } else if (user.role === 'admin' || user.role === 'manager') {
      adminInfo = await Administrator.findOne({ userId: user._id });
    }

    await AuditService.log(user._id, 'USER_LOGIN', `User ${user.email} (${user.role}) logged in successfully.`);

    const token = generateToken(user._id);

    return res.json({
      success: true,
      token,
      user: {
        id: user._id,
        name: user.name,
        email: user.email,
        phone: user.phone,
        role: user.role,
        address: user.address,
        customerId: customerInfo ? customerInfo.customerId : null,
        accountNumbers: customerInfo ? customerInfo.accountNumbers : [],
        adminId: adminInfo ? adminInfo.adminId : null,
        adminRole: adminInfo ? adminInfo.role : null,
        department: adminInfo ? adminInfo.department : null
      }
    });
  } catch (error) {
    return res.status(500).json({ success: false, message: error.message });
  }
};

// @desc    Get current user profile
// @route   GET /api/auth/me
exports.getMe = async (req, res) => {
  try {
    const user = req.user;
    let customerInfo = null;
    let adminInfo = null;

    if (user.role === 'customer') {
      customerInfo = await Customer.findOne({ userId: user._id });
      if (customerInfo) {
        const bAccounts = await BankAccount.find({ customerId: customerInfo._id });
        const allAccs = Array.from(new Set([
          ...(customerInfo.accountNumbers || []),
          ...bAccounts.map((a) => a.accountNumber)
        ]));
        customerInfo.accountNumbers = allAccs;
      }
    } else if (user.role === 'admin' || user.role === 'manager') {
      adminInfo = await Administrator.findOne({ userId: user._id });
    }

    res.json({
      success: true,
      user: {
        id: user._id,
        name: user.name,
        email: user.email,
        phone: user.phone,
        role: user.role,
        address: user.address,
        customerId: customerInfo ? customerInfo.customerId : null,
        accountNumbers: customerInfo ? customerInfo.accountNumbers : [],
        adminId: adminInfo ? adminInfo.adminId : null,
        adminRole: adminInfo ? adminInfo.role : null,
        department: adminInfo ? adminInfo.department : null
      }
    });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

// @desc    Logout user
// @route   POST /api/auth/logout
exports.logout = async (req, res) => {
  if (req.user) {
    await AuditService.log(req.user._id, 'USER_LOGOUT', `User ${req.user.email} logged out.`);
  }
  res.json({ success: true, message: 'Logged out successfully' });
};
