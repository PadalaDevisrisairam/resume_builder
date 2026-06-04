const mongoose = require('mongoose');

const Schema = new mongoose.Schema({
  name: { type: String, required: true },
  email: { type: String, required: true },
  phonenumber: { type: String, required: true },
  education: { type: String, required: true },
  skills: { type: String, required: true },
  linkedinurl: { type: String, required: true },
  githuburl: { type: String, required: true }
});

const ResumeForm = mongoose.model('resumeformdata', Schema, 'resumeformdata');
module.exports = ResumeForm;