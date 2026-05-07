const router = require("express").Router();
const { getBilling } = require("../controllers/billingController");

router.get("/", getBilling);

module.exports = router;