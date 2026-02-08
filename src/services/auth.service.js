const bcrypt = require('bcryptjs');
const User = require('../models/User.model');
const { generateToken } = require('../utils/jwt');

class AuthService {
  async signup({ email, password, username }) {
    // Check if user already exists
    const existingUser = await User.findOne({ $or: [{ email }, { username }] });
    if (existingUser) {
      throw new Error('User with this email or username already exists');
    }

    // Hash password
    const salt = await bcrypt.genSalt(10);
    const password= await bcrypt.hash(password, salt);

    // Create user
    const user = new User({
      email,
      password,
      username: username || email.split('@')[0], // Default username from email
    });

    await user.save();

    // Generate token
    const token = generateToken({ id: user._id, email: user.email, role: user.role });

    return {
      access_token: token,
      user: {
        id: user._id,
        email: user.email,
        username: user.username,
        role: user.role,
      },
    };
  }

  async login({ email, password }) {
    // Find user
    const user = await User.findOne({ email });
    if (!user) {
      throw new Error('Invalid email or password');
    }

    // Check password
    const isMatch = await bcrypt.compare(password, user.password);
    if (!isMatch) {
      throw new Error('Invalid email or password');
    }

    // Generate token
    const token = generateToken({ id: user._id, email: user.email, role: user.role });

    return {
      access_token: token,
      user: {
        id: user._id,
        email: user.email,
        username: user.username,
        role: user.role,
      },
    };
  }
}

module.exports = new AuthService();
