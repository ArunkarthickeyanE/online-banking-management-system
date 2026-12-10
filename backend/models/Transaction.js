const mongoose = require('mongoose');

const transactionSchema = new mongoose.Schema(
  {
    transactionId: {
      type: String,
      required: true,
      unique: true
    },
    senderAccount: {
      type: String,
      required: true
    },
    receiverAccount: {
      type: String,
      required: true
    },
    senderName: {
      type: String,
      default: ''
    },
    receiverName: {
      type: String,
      default: ''
    },
    transactionType: {
      type: String,
      enum: ['TRANSFER', 'DEPOSIT', 'WITHDRAWAL'],
      required: true
    },
    amount: {
      type: Number,
      required: true,
      min: [1, 'Amount must be greater than zero']
    },
    remarks: {
      type: String,
      default: ''
    },
    status: {
      type: String,
      enum: ['SUCCESS', 'PENDING', 'FAILED'],
      default: 'SUCCESS'
    },
    transactionDate: {
      type: Date,
      default: Date.now
    }
  },
  { timestamps: true }
);

module.exports = mongoose.model('Transaction', transactionSchema);
