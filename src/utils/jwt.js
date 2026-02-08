const jwt = require('jsonwebtoken');

const signAccessToken = (payload) => {
  return jwt.sign(payload, process.env.JWT_SECRET || "your_super_secret_jwt_key_here", { expiresIn: '15m' });
};

const signRefreshToken = (payload) => {
  return jwt.sign(payload, process.env.JWT_SECRET || "your_super_secret_jwt_key_here", { expiresIn: '30d' });
};

const verifyRefreshToken = (token) => {
  try {
    return jwt.verify(token, process.env.JWT_SECRET || "your_super_secret_jwt_key_here");
  } catch (error) {
    throw new Error('Invalid refresh token');
  }
};

const generateToken = (payload) => {
  return jwt.sign(payload, process.env.JWT_SECRET, { expiresIn: '7d' });
};

const verifyToken = (token) => {
  try {
    return jwt.verify(token, process.env.JWT_SECRET);
  } catch (error) {
    throw new Error('Invalid token');
  }
};

module.exports = { signAccessToken, signRefreshToken, verifyRefreshToken, generateToken, verifyToken };
