const mongoose = require('mongoose');

const bankAccountSchema = new mongoose.Schema(
  {
    accountNumber: {
      type: String,
      required: true,
      unique: true
    },
    customerId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Customer',
      required: true
    },
    accountType: {
      type: String,
      enum: ['Savings', 'Current'],
      default: 'Savings'
    },
    balance: {
      type: Number,
      required: true,
      default: 0.0
    },
    currency: {
      type: String,
      default: 'INR'
    },
    status: {
      type: String,
      enum: ['Active', 'Suspended', 'Blocked', 'Closed'],
      default: 'Active'
    }
  },
  { timestamps: true }
);

// Method to encapsulate checking balance
bankAccountSchema.methods.hasSufficientBalance = function (amount) {
  return this.balance >= amount;
};

module.exports = mongoose.model('BankAccount', bankAccountSchema);
