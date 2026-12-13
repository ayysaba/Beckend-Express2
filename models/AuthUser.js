const mongoose = require('mongoose');

const authUserSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: true,
      trim: true
    },
    email: {
      type: String,
      required: true,
      unique: true,
      lowercase: true,
      trim: true
    },
    password: {
      type: String,
      required: true
    }
  },
  {
    timestamps: true,
    collection: 'AuthUsers'
  }
);

const AuthUser = mongoose.model('AuthUser', authUserSchema, 'AuthUsers');

module.exports = AuthUser;
