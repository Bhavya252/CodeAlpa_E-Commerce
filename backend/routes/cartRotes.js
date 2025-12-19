const express = require("express");
const router = express.Router();

const {
  addToBag,
  getAllCart,
  setQuantity,
  deleteItem
} = require("../controllers/cartController");

// CART ROUTES
router.post("/add/:id", addToBag);           // add product to cart
router.get("/:userID", getAllCart);          // get user cart
router.patch("/quantity/:id", setQuantity);  // update quantity
router.delete("/:id", deleteItem);           // delete item

module.exports = router;
