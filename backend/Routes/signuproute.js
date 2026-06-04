const express = require('express');
const router = express.Router();
const SignUp = require('../models/signup');

router.post('/signup', async (req, res) => {
  try {
    const data = new SignUp(req.body);
    await data.save();
    res.json({ success: true, message: 'SignUp saved!' });
  } catch (error) {
    res.status(400).json({ success: false, error: error.message });
  }
});

router.get('/signup', async (req, res) => {
  try {
    const signups = await SignUp.find();
    res.json(resumes);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

module.exports = router;