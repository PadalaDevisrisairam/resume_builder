const express = require('express')
const loginroute = express.Router();
const SignUp = require('../models/signup');
const { body, validationResult } = require('express-validator');

loginroute.post('/login', async (req, res) => {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
        return res.status(400).json({ error: errors.array() });
    }
    let username = req.body.username;
    try {
        const data = await SignUp.findOne({ username });
        if (!data) {
            return res.json({ success: "youdonot" })
        }
        if (data.password !== req.body.password) {

            return res.json({ success: "passwordwrong" })
        }
        else {
            res.json({ success: true })
        }
    }
    catch (error) {
        console.log(error.message);
        console.log(res);
        res.json({ success: false });
    }
})
module.exports = loginroute;