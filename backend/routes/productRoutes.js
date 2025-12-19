const express = require("express");
const router = express.Router();

const {
  getProducts,
  getProductById,
  addProduct,
  updateProduct,
  deleteProduct
} = require("../controllers/productController");

// PRODUCT ROUTES
router.get("/", getProducts);               // GET all products
router.get("/:id", getProductById);         // GET a single product
router.post("/", addProduct);               // ADD product
router.patch("/:id", updateProduct);        // UPDATE product
router.delete("/:id", deleteProduct);       // DELETE product

module.exports = router;
