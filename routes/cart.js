const express = require("express");

const cartController = require("../controllers/cart");
const { verify } = require("../auth");

const router = express.Router();
router.get("/get-cart", verify, cartController.retrieveCart);

router.post("/add-to-cart", verify, cartController.addToCart);


//router.get("/get-cart", verify, cartController.retrieveCart);
router.patch("/update-cart-quantity", verify, cartController.updateCartQuantity);

router.delete("/:productId/remove-from-cart", verify, cartController.removeFromCart);

module.exports = router;