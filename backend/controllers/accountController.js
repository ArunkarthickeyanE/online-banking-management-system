const BankAccount = require('../models/BankAccount');
const Customer = require('../models/Customer');

// @desc    Get Accounts of Logged-in Customer
// @route   GET /api/accounts
exports.getAccounts = async (req, res) => {
  try {
    const customer = await Customer.findOne({ userId: req.user._id });
    if (!customer) {
      return res.status(404).json({ success: false, message: 'Customer record not found' });
    }

    const accounts = await BankAccount.find({ customerId: customer._id });
    res.json({ success: true, accounts });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

// @desc    Get Account Details by ID or Account Number
// @route   GET /api/accounts/:id
exports.getAccountById = async (req, res) => {
  try {
    const customer = await Customer.findOne({ userId: req.user._id });

    const account = await BankAccount.findOne({
      $or: [{ _id: req.params.id }, { accountNumber: req.params.id }],
      customerId: customer._id
    });

    if (!account) {
      return res.status(404).json({ success: false, message: 'Account not found' });
    }

    res.json({ success: true, account });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

// @desc    Get Balance of specified account
// @route   GET /api/accounts/:id/balance
exports.getBalance = async (req, res) => {
  try {
    const customer = await Customer.findOne({ userId: req.user._id });

    const account = await BankAccount.findOne({
      $or: [{ _id: req.params.id }, { accountNumber: req.params.id }],
      customerId: customer._id
    });

    if (!account) {
      return res.status(404).json({ success: false, message: 'Account not found' });
    }

    res.json({
      success: true,
      accountNumber: account.accountNumber,
      balance: account.balance,
      currency: account.currency,
      status: account.status
    });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

// @desc    Lookup Account by Account Number (for verifying recipient)
// @route   GET /api/accounts/lookup/:accountNumber
exports.lookupAccount = async (req, res) => {
  try {
    const { accountNumber } = req.params;
    const account = await BankAccount.findOne({ accountNumber: String(accountNumber).trim() }).populate({
      path: 'customerId',
      populate: { path: 'userId', select: 'name email' }
    });

    if (!account) {
      return res.status(404).json({ success: false, message: 'Account not found in Mahee Bank' });
    }

    const holderName = account.customerId?.userId?.name || 'Mahee Bank Customer';

    res.json({
      success: true,
      accountNumber: account.accountNumber,
      holderName,
      bankName: 'Mahee Bank',
      status: account.status,
      accountType: account.accountType
    });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};
