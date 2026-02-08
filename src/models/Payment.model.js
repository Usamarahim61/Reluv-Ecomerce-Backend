const mongoose = require("mongoose");

const paymentSchema = new mongoose.Schema(
  {
    orderId: { type: mongoose.Schema.Types.ObjectId, ref: "Order", required: true, index: true },

    provider: { type: String, enum: ["STRIPE", "LOCAL"], required: true },

    providerReference: { type: String, index: true },

    amount: { type: Number, required: true },
    currency: { type: String, default: "EUR" },

    status: {
      type: String,
      enum: ["INITIATED", "SUCCESS", "FAILED", "REFUNDED"],
      default: "INITIATED",
      index: true,
    },
  },
  { timestamps: true }
);

module.exports = mongoose.model("Payment", paymentSchema);
