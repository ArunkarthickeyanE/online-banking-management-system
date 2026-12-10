const mongoose = require('mongoose');

const customerSchema = new mongoose.Schema(
  {
    userId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      required: true
    },
    customerId: {
      type: String,
      required: true,
      unique: true
    },
    accountNumbers: [
      {
        type: String
      }
    ],
    status: {
      type: String,
      enum: ['Active', 'Suspended', 'Blocked'],
      default: 'Active'
    }
  },
  { timestamps: true }
);

module.exports = mongoose.model('Customer', customerSchema);
