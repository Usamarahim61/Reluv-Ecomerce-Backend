const mongoose = require("mongoose");

const reportSchema = new mongoose.Schema(
  {
    reporterId: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true },

    targetType: { type: String, enum: ["USER", "ITEM", "MESSAGE"], required: true },
    targetId: { type: mongoose.Schema.Types.ObjectId, required: true },

    reason: { type: String, required: true },
    description: { type: String },

    status: { type: String, enum: ["OPEN", "CLOSED"], default: "OPEN", index: true },
  },
  { timestamps: true }
);

module.exports = mongoose.model("Report", reportSchema);
