const router = require("express").Router();
const { getUserProfile, updateUserProfile } = require("../controllers/users.controller");
const { authenticate } = require("../middlewares/auth.middleware");

router.get("/:id", getUserProfile);
router.put("/profile", authenticate, updateUserProfile);

module.exports = router;
