// backend/controllers/resumeController.js

const ResumeForm = require('../models/resumeform');

// Create a new resume
exports.createResume = async (req, res) => {
  try {
    const data = new ResumeForm(req.body);
    await data.save();
    res.json({ success: true, message: 'Resume saved!' });
  } catch (error) {
    res.status(400).json({ success: false, error: error.message });
  }
};

// Get all resumes
exports.getAllResumes = async (req, res) => {
  try {
    const resumes = await ResumeForm.find();
    res.json(resumes);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

// (Optional) Get a single resume by ID
exports.getResumeById = async (req, res) => {
  try {
    const resume = await ResumeForm.findById(req.params.id);
    if (!resume) return res.status(404).json({ error: 'Resume not found' });
    res.json(resume);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

// (Optional) Update a resume by ID
exports.updateResume = async (req, res) => {
  try {
    const resume = await ResumeForm.findByIdAndUpdate(req.params.id, req.body, { new: true });
    if (!resume) return res.status(404).json({ error: 'Resume not found' });
    res.json({ success: true, resume });
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
};

// (Optional) Delete a resume by ID
exports.deleteResume = async (req, res) => {
  try {
    const resume = await ResumeForm.findByIdAndDelete(req.params.id);
    if (!resume) return res.status(404).json({ error: 'Resume not found' });
    res.json({ success: true, message: 'Resume deleted' });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};