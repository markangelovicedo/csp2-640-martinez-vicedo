const express = require("express");

const cartController = require("../controllers/cart");
const { verify } = require("../auth");

const router = express.Router();

router.get("/get-cart", verify, cartControllers.retrieveCart);

router.post("/add-to-cart", verify, cartControllers.addToCart);

router.patch("/update-cart-quantity", verify, cartControllers.updateCartQuantity);


module.exports = router;