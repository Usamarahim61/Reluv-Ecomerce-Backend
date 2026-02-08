const User = require("../models/User.model");

async function getUserProfile(req, res) {
  const user = await User.findById(req.params.id).select("-password");
  if (!user) return res.status(404).json({ message: "User not found" });

  res.json(user);
}

async function updateUserProfile(req, res) {
  const userId = req.user.userId;
  const updates = req.body;

  // Prevent updating sensitive fields
  delete updates.password;
  delete updates.role;
  delete updates.isVerified;

  const user = await User.findByIdAndUpdate(userId, updates, { new: true }).select("-password");
  if (!user) return res.status(404).json({ message: "User not found" });

  res.json(user);
}

module.exports = { getUserProfile, updateUserProfile };
