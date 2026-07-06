const mongoose = require('mongoose');

const userSchema = new mongoose.Schema({
  email: { 
    type: String, 
    required: true, 
    unique: true 
  },
  password: { 
    type: String, 
    required: true 
  },
  role: {
    type: String,
    enum: ['restaurant', 'consumer'], // Keeps our app organized!
    default: 'consumer'
  }
});

module.exports = mongoose.model('User', userSchema);