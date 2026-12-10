const mongoose = require('mongoose');

const administratorSchema = new mongoose.Schema(
  {
    userId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      required: true
    },
    adminId: {
      type: String,
      required: true,
      unique: true
    },
    role: {
      type: String,
      default: 'SUPER_ADMIN'
    },
    permissions: [
      {
        type: String
      }
    ],
    department: {
      type: String,
      default: 'General Administration'
    },
    branch: {
      type: String,
      default: 'Main Branch'
    }
  },
  { timestamps: true }
);

module.exports = mongoose.model('Administrator', administratorSchema);
