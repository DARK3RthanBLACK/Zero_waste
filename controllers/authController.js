const User = require('../models/users');
const bcrypt = require('bcrypt');
const jwt = require('jsonwebtoken');

// 1. SIGN UP (Create Account)
const registerUser = async (req, res) => {
  try {
    const { email, password, role } = req.body;

    // Check if user already exists
    const existingUser = await User.findOne({ email });
    if (existingUser) {
      return res.status(400).json({ error: "Email already in use." });
    }

    // Hash the password for security (salt rounds = 10)
    const hashedPassword = await bcrypt.hash(password, 10);

    // Save the new user
    const newUser = new User({
      email,
      password: hashedPassword,
      role
    });
    await newUser.save();

    res.status(201).json({ message: "User registered successfully!" });
  } catch (error) {
    res.status(500).json({ error: "Failed to register user." });
  }
};

// 2. LOG IN (Get the Wristband)
const loginUser = async (req, res) => {
  try {
    const { email, password } = req.body;

    // Find the user by email
    const user = await User.findOne({ email });
    if (!user) {
      return res.status(401).json({ error: "Invalid email or password." });
    }

    // Compare the typed password with the hashed password in the DB
    const isPasswordValid = await bcrypt.compare(password, user.password);
    if (!isPasswordValid) {
      return res.status(401).json({ error: "Invalid email or password." });
    }

    // 🏆 SUCCESS! Mint the JWT Token (The Wristband)
    const token = jwt.sign(
      { userId: user._id, role: user.role }, // Payload (data inside token)
      process.env.JWT_SECRET,                // Secret Signature
      { expiresIn: '24h' }                   // Expiration
    );

    // Send the token back to the user's phone/browser
    res.status(200).json({
      message: "Login successful!",
      token: token
    });
  } catch (error) {
    res.status(500).json({ error: "Failed to log in." });
  }
};

module.exports = { registerUser, loginUser };