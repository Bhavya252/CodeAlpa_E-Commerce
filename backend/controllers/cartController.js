const cartItem = require("../models/cartModel");
const products = require("../models/ProductModel");

// ADD TO CART
module.exports.addToBag = async (req, res) => {
  try {
    const userID = req.body.userID;
    const { id } = req.params; // productId

    // get product details
    const product = await products.findById(id);
    if (!product) return res.status(404).json({ message: "Product not found" });

    // check if user already added this product
    const existingItem = await cartItem.findOne({
      userID,
      name: product.name
    });

    if (existingItem) {
      // increase quantity only for this user
      await cartItem.findByIdAndUpdate(existingItem._id, {
        $inc: { quantity: 1 }
      });
    } else {
      // create new cart item for user
      await cartItem.create({
        ...product.toObject(),
        quantity: 1,
        userID
      });
    }

    const updatedCart = await cartItem.find({ userID });
    res.status(200).json(updatedCart);

  } catch (error) {
    console.log(error.message);
    res.status(500).json({ error: error.message });
  }
};

// GET ALL CART ITEMS FOR USER
module.exports.getAllCart = async (req, res) => {
  try {
    const userID = req.params.id;
    const cart = await cartItem.find({ userID });
    res.status(200).json(cart);
  } catch (error) {
    res.status(500).send(error.message);
  }
};

// UPDATE QUANTITY
module.exports.setQuantity = async (req, res) => {
  try {
    const { quant, userID } = req.body;
    const { id } = req.params; // cart item id

    await cartItem.findOneAndUpdate(
      { _id: id, userID },
      { quantity: quant }
    );

    const updatedCart = await cartItem.find({ userID });
    res.json(updatedCart);

  } catch (error) {
    console.log(error.message);
    res.status(500).json({ error: error.message });
  }
};

// DELETE ITEM
module.exports.deleteItem = async (req, res) => {
  try {
    const { userID } = req.body;
    const { id } = req.params;

    await cartItem.findOneAndDelete({
      _id: id,
      userID
    });

    const updatedCart = await cartItem.find({ userID });
    res.json(updatedCart);

  } catch (error) {
    console.log(error.message);
    res.status(500).json({ error: error.message });
  }
};

