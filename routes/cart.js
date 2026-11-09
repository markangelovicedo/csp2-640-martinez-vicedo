const express = require("express");

const cartController = require("../controllers/cart");
const { verify } = require("../auth");

const router = express.Router();

<<<<<<< HEAD
router.get("/get-cart", verify, cartController.retrieveCart);

router.post("/add-to-cart", verify, cartController.addToCart);

=======

//router.get("/get-cart", verify, cartController.retrieveCart);

router.post("/add-to-cart", verify, cartController.addToCart);

>>>>>>> 2b1fa742af36cbb6cff89b8a1a20e898c35ac8cb
router.patch("/update-cart-quantity", verify, cartController.updateCartQuantity);


module.exports = router;