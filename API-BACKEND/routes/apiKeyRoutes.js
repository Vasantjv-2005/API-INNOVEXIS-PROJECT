const router = require("express").Router();
const { createKey, getKeys, deleteKey } = require("../controllers/apiKeyController");
const { protect } = require("../middleware/authMiddleware");

router.post("/", protect, createKey);
router.get("/", protect, getKeys);
router.delete("/:id", protect, deleteKey);

module.exports = router;