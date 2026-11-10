const express = require("express");
const productController = require("../controllers/product");

const { verify, verifyAdmin } = require("../auth");

//[SECTION] Routing Component
const router = express.Router();

//[SECTION] Route for creating a product
router.post("/", verify, verifyAdmin, productController.addProduct); 

//[SECTION] Route for retrieving all products
router.get("/all", verify, verifyAdmin, productController.getAllProducts); 

//[SECTION] Route for retrieving all active products
router.get("/active", productController.getAllActive);

//[SECTION] Route for retrieving a specific product
router.get("/:productId", productController.getProduct);

router.patch("/:productId/update", verify, verifyAdmin, productController.updateProduct);
router.patch("/:productId/archive", verify, verifyAdmin, productController.archiveProduct);
router.patch("/:productId/activate", verify, verifyAdmin, productController.activateProduct);

router.post("/search-by-price", productController.searchByPrice);

router.post("/search-by-name", productController.searchProductsByName);
module.exports = router;