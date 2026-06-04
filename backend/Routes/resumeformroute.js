const express = require('express');
const router = express.Router();
const resumeController = require('../controllers/resumeController');

// Create resume
router.post('/resumeform', resumeController.createResume);

// Get all resumes
router.get('/resumeform', resumeController.getAllResumes);

// (Optional) Get, update, delete by ID
router.get('/resumeform/:id', resumeController.getResumeById);
router.put('/resumeform/:id', resumeController.updateResume);
router.delete('/resumeform/:id', resumeController.deleteResume);

module.exports = router;