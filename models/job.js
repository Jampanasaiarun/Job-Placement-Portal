const mongoose = require('mongoose');

const jobSchema = new mongoose.Schema(
  {
    title: {
      type: String,
      required: true,
    },
    companyName: {
      type: String,
      required: true,
    },
    recruiterId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      required: true,
    },
    location: {
      type: String,
      required: true,
    },
    type: {
      type: String,
      enum: ['intern', 'full-time'],
      default: 'full-time',
    },
    ctc: {
      type: Number, // use LPA or any unit you like
    },
    description: {
      type: String,
    },

    // For recommendations
    requiredSkills: [
      {
        type: String,
      },
    ],

    // Eligibility rules
    minCgpa: {
      type: Number,
      default: 0,
    },
    allowedBranches: [
      {
        type: String,
      },
    ],
    allowedPassOutYears: [
      {
        type: Number,
      },
    ],
    allowBacklogs: {
      type: Boolean,
      default: true,
    },
  },
  { timestamps: true }
);

module.exports = mongoose.model('Job', jobSchema);