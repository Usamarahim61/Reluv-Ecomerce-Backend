const router = require("express").Router();
const { authenticate } = require("../middlewares/auth.middleware");
const { createItem, getItems, getItemById } = require("../controllers/items.controller");

router.get("/", getItems);
router.get("/:id", getItemById);
router.post("/", authenticate, createItem);

module.exports = router;
