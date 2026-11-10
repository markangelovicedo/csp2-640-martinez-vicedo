const express = require("express");
const orderController = require("../controllers/order");
const { verify, verifyAdmin } = require("../auth");

const router = express.Router();

router.get("/all-orders", verify, verifyAdmin, orderController.getAllOrders);

module.exports = router;