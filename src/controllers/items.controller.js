const Item = require("../models/Item.model");

async function createItem(req, res) {
  const userId = req.user.userId;

  const item = await Item.create({
    ...req.body,
    sellerId: userId,
  });

  res.status(201).json(item);
}

async function getItems(req, res) {
  const {
    q,
    categoryId,
    brandId,
    sizeId,
    condition,
    minPrice,
    maxPrice,
    sellerId,
    sort = "newest",
    page = 1,
    limit = 20,
  } = req.query;

  const filter = { status: "AVAILABLE" };

  if (q) filter.$text = { $search: q };
  if (categoryId) filter.categoryId = categoryId;
  if (brandId) filter.brandId = brandId;
  if (sizeId) filter.sizeId = sizeId;
  if (condition) filter.condition = condition;
  if (sellerId) filter.sellerId = sellerId;

  if (minPrice || maxPrice) {
    filter.price = {};
    if (minPrice) filter.price.$gte = Number(minPrice);
    if (maxPrice) filter.price.$lte = Number(maxPrice);
  }

  let sortQuery = { createdAt: -1 };
  if (sort === "cheapest") sortQuery = { price: 1 };
  if (sort === "expensive") sortQuery = { price: -1 };

  const skip = (Number(page) - 1) * Number(limit);

  const [items, total] = await Promise.all([
    Item.find(filter)
      .sort(sortQuery)
      .skip(skip)
      .limit(Number(limit)),
    Item.countDocuments(filter),
  ]);

  res.json({
    page: Number(page),
    limit: Number(limit),
    total,
    items,
  });
}

async function getItemById(req, res) {
  const item = await Item.findById(req.params.id).populate("sellerId", "username avatarUrl");
  if (!item) return res.status(404).json({ message: "Item not found" });

  res.json(item);
}

module.exports = { createItem, getItems, getItemById };
