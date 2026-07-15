const express = require('express');
const Job = require('../models/Job');
const jwt = require('jsonwebtoken');

const router = express.Router();

// Simple middleware to check JWT and role
function authRecruiter(req, res, next) {
  try {
    const authHeader = req.headers.authorization;
    if (!authHeader || !authHeader.startsWith('Bearer ')) {
      return res.status(401).json({ message: 'No token provided' });
    }

    const token = authHeader.split(' ')[1];
    const decoded = jwt.verify(token, process.env.JWT_SECRET);

    if (decoded.role !== 'recruiter' && decoded.role !== 'admin') {
      return res.status(403).json({ message: 'Only recruiters/admins can create jobs' });
    }

    // attach user info for later
    req.user = decoded;
    next();
  } catch (err) {
    console.error('authRecruiter error:', err);
    return res.status(401).json({ message: 'Invalid or expired token' });
  }
}

// POST /api/jobs  (create job)
router.post('/', authRecruiter, async (req, res) => {
  try {
    const {
      title,
      companyName,
      location,
      type,
      ctc,
      description,
      requiredSkills,
      minCgpa,
      allowedBranches,
      allowedPassOutYears,
      allowBacklogs,
    } = req.body;

    if (!title || !companyName || !location) {
      return res.status(400).json({ message: 'Title, companyName and location are required' });
    }

    const job = new Job({
      title,
      companyName,
      recruiterId: req.user.id,
      location,
      type,
      ctc,
      description,
      requiredSkills: requiredSkills || [],
      minCgpa: minCgpa ?? 0,
      allowedBranches: allowedBranches || [],
      allowedPassOutYears: allowedPassOutYears || [],
      allowBacklogs: allowBacklogs ?? true,
    });

    await job.save();

    return res.status(201).json({ message: 'Job created successfully', job });
  } catch (err) {
    console.error('Create job error:', err);
    return res.status(500).json({ message: 'Server error while creating job' });
  }
});

// GET /api/jobs  (list jobs)
router.get('/', async (req, res) => {
  try {
    const jobs = await Job.find().sort({ createdAt: -1 });
    return res.json(jobs);
  } catch (err) {
    console.error('List jobs error:', err);
    return res.status(500).json({ message: 'Server error while fetching jobs' });
  }
});

module.exports = router;