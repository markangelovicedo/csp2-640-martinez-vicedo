const express = require("express");
const orderController = require("../controllers/order");
const { verify, verifyAdmin } = require("../auth");

const router = express.Router();

router.post("/checkout", verify, orderController.checkoutOrder);
router.get("/my-orders", verify, orderController.myOrders);
router.get("/all-orders", verify, verifyAdmin, orderController.getAllOrders);

module.exports = router;