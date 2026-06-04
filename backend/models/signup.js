const mongoose = require('mongoose');

const Schema = new mongoose.Schema({
  username: { type: String, required: true },
  firstname: { type: String, required: true },
  lastname: { type: String, required: true },
  email: { type: String, required: true },
  password: { type: String, required: true },
});

const SignUp = mongoose.model('signup', Schema, 'signupdata');
module.exports = SignUp;