const mongoose = require("mongoose");

const userSchema = new mongoose.Schema(
  {
    username: { type: String, required: true, unique: true, index: true },
    email: { type: String, required: true, unique: true, index: true },
    password: { type: String, required: true, select: false },

    fullName: { type: String },
    avatarUrl: { type: String },
    bio: { type: String },

    role: { type: String, enum: ["USER", "ADMIN"], default: "USER" },
    isVerified: { type: Boolean, default: false },

    rating: { type: Number, default: 0 },
    reviews: { type: Number, default: 0 },
    location: { type: String },
    lastSeen: { type: Date },
    followers: { type: Number, default: 0 },
    following: { type: Number, default: 0 },
    badge: { type: String },
  },
  { timestamps: true }
);

module.exports = mongoose.model("User", userSchema);
