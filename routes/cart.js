const express = require("express");

const cartController = require("../controllers/cart");
const { verify } = require("../auth");

const router = express.Router();
router.get("/get-cart", verify, cartController.retrieveCart);

router.post("/add-to-cart", verify, cartController.addToCart);


//router.get("/get-cart", verify, cartController.retrieveCart);
router.patch("/update-cart-quantity", verify, cartController.updateCartQuantity);

router.put("/clear-cart", verify, cartController.clearCart);

module.exports = router;