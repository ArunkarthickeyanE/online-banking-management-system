const express = require('express');
const router = express.Router();
const {
  getBeneficiaries,
  addBeneficiary,
  updateBeneficiary,
  deleteBeneficiary
} = require('../controllers/beneficiaryController');
const { protect } = require('../middleware/auth');
const { requireRole } = require('../middleware/role');

router.get('/', protect, requireRole('customer'), getBeneficiaries);
router.post('/', protect, requireRole('customer'), addBeneficiary);
router.put('/:id', protect, requireRole('customer'), updateBeneficiary);
router.delete('/:id', protect, requireRole('customer'), deleteBeneficiary);

module.exports = router;
