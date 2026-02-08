const mongoose = require("mongoose");

const itemSchema = new mongoose.Schema(
  {
    sellerId: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true, index: true },

    title: { type: String, required: true, index: true },
    description: { type: String },

    price: { type: Number, required: true, index: true },
    currency: { type: String, default: "EUR" },

    condition: {
      type: String,
      enum: ["NEW", "LIKE_NEW", "GOOD", "FAIR"],
      required: true,
      index: true,
    },

    status: {
      type: String,
      enum: ["AVAILABLE", "RESERVED", "SOLD", "DELETED"],
      default: "AVAILABLE",
      index: true,
    },

    categoryId: { type: mongoose.Schema.Types.ObjectId, ref: "Category", index: true },
    brandId: { type: mongoose.Schema.Types.ObjectId, ref: "Brand", index: true },
    sizeId: { type: mongoose.Schema.Types.ObjectId, ref: "Size", index: true },

    color: { type: String, index: true },

    location: {
      country: { type: String, index: true },
      city: { type: String, index: true },
    },

    images: [
      {
        url: String,
        publicId: String, // for Cloudinary
        sortOrder: Number,
      },
    ],

    viewsCount: { type: Number, default: 0 },
  },
  { timestamps: true }
);

// 🔥 Important indexes for filtering
itemSchema.index({ title: "text", description: "text" });
itemSchema.index({ price: 1, createdAt: -1 });
itemSchema.index({ categoryId: 1, brandId: 1, sizeId: 1, condition: 1 });

module.exports = mongoose.model("Item", itemSchema);
