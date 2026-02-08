const mongoose = require("mongoose");

const conversationSchema = new mongoose.Schema(
  {
    itemId: { type: mongoose.Schema.Types.ObjectId, ref: "Item", required: true, index: true },

    buyerId: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true, index: true },
    sellerId: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true, index: true },

    lastMessage: { type: String },
    lastMessageAt: { type: Date, default: null },
  },
  { timestamps: true }
);

// prevent duplicates: 1 chat per buyer/seller/item
conversationSchema.index({ itemId: 1, buyerId: 1, sellerId: 1 }, { unique: true });

module.exports = mongoose.model("Conversation", conversationSchema);
