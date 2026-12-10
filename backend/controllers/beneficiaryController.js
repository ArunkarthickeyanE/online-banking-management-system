const Beneficiary = require('../models/Beneficiary');
const Customer = require('../models/Customer');
const AuditService = require('../services/auditService');

// @desc    Get All Beneficiaries for Customer
// @route   GET /api/beneficiaries
exports.getBeneficiaries = async (req, res) => {
  try {
    const customer = await Customer.findOne({ userId: req.user._id });
    if (!customer) {
      return res.status(404).json({ success: false, message: 'Customer record not found' });
    }

    const beneficiaries = await Beneficiary.find({ customerId: customer._id }).sort({ createdAt: -1 });
    res.json({ success: true, beneficiaries });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

// @desc    Add Beneficiary
// @route   POST /api/beneficiaries
exports.addBeneficiary = async (req, res) => {
  try {
    const { name, accountNumber, bankName, ifscCode, nickname } = req.body;

    if (!name || !accountNumber || !bankName || !ifscCode) {
      return res.status(400).json({ success: false, message: 'Please provide name, account number, bank name, and IFSC code' });
    }

    const customer = await Customer.findOne({ userId: req.user._id });

    // Check if beneficiary already exists
    const existing = await Beneficiary.findOne({ customerId: customer._id, accountNumber });
    if (existing) {
      return res.status(400).json({ success: false, message: 'Beneficiary with this account number already exists' });
    }

    const beneficiary = await Beneficiary.create({
      customerId: customer._id,
      name,
      accountNumber,
      bankName,
      ifscCode,
      nickname: nickname || name,
      status: 'Active'
    });

    await AuditService.log(req.user._id, 'ADD_BENEFICIARY', `Added beneficiary ${name} (${accountNumber})`);

    res.status(201).json({
      success: true,
      message: 'Beneficiary added successfully',
      beneficiary
    });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

// @desc    Update Beneficiary
// @route   PUT /api/beneficiaries/:id
exports.updateBeneficiary = async (req, res) => {
  try {
    const customer = await Customer.findOne({ userId: req.user._id });
    let beneficiary = await Beneficiary.findOne({ _id: req.params.id, customerId: customer._id });

    if (!beneficiary) {
      return res.status(404).json({ success: false, message: 'Beneficiary not found' });
    }

    const { name, bankName, ifscCode, nickname, status } = req.body;
    if (name) beneficiary.name = name;
    if (bankName) beneficiary.bankName = bankName;
    if (ifscCode) beneficiary.ifscCode = ifscCode;
    if (nickname) beneficiary.nickname = nickname;
    if (status) beneficiary.status = status;

    await beneficiary.save();

    await AuditService.log(req.user._id, 'UPDATE_BENEFICIARY', `Updated beneficiary ${beneficiary.name}`);

    res.json({ success: true, message: 'Beneficiary updated successfully', beneficiary });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

// @desc    Delete Beneficiary
// @route   DELETE /api/beneficiaries/:id
exports.deleteBeneficiary = async (req, res) => {
  try {
    const customer = await Customer.findOne({ userId: req.user._id });
    const beneficiary = await Beneficiary.findOneAndDelete({ _id: req.params.id, customerId: customer._id });

    if (!beneficiary) {
      return res.status(404).json({ success: false, message: 'Beneficiary not found' });
    }

    await AuditService.log(req.user._id, 'DELETE_BENEFICIARY', `Removed beneficiary ${beneficiary.name}`);

    res.json({ success: true, message: 'Beneficiary removed successfully' });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};
