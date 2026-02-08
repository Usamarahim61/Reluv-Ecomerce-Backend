const Item = require("../models/Item.model");

class ItemsService {
  async createItem(data) {
    return Item.create(data);
  }

  async getItems(filter, options) {
    const { sort, skip, limit } = options;
    return Item.find(filter).sort(sort).skip(skip).limit(limit);
  }

  async countItems(filter) {
    return Item.countDocuments(filter);
  }

  async getItemById(id) {
    return Item.findById(id).populate("sellerId", "username avatarUrl");
  }
}

module.exports = new ItemsService();
