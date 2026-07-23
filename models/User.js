const mongoose = require('mongoose');

const userSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: true,
    },
    email: {
      type: String,
      required: true,
      unique: true,
    },
    passwordHash: {
      type: String,
      required: true,
    },
    role: {
      type: String,
      enum: ['student', 'recruiter', 'admin'],
      default: 'student',
    },
    // extra profile fields you can extend later
    skills: [String],
    cgpa: Number,
    branch: String,
    passOutYear: Number,
  },
  { timestamps: true }
);

module.exports = mongoose.model('User', userSchema);
