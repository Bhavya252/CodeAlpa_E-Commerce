const Product = require("../models/ProductModel");

// GET ALL PRODUCTS
exports.getProducts = async (req, res) => {
  try {
    const products = await Product.find();
    res.status(200).json(products);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// GET SINGLE PRODUCT BY ID
exports.getProductById = async (req, res) => {
  try {
    const product = await Product.findById(req.params.id);

    if (!product) return res.status(404).json({ message: "Product not found" });

    res.json(product);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// ADD NEW PRODUCT (Admin)
exports.addProduct = async (req, res) => {
  try {
    const product = new Product(req.body);
    await product.save();

    res.json({ message: "Product added", product });
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
};

// UPDATE PRODUCT (Admin)
exports.updateProduct = async (req, res) => {
  try {
    const updated = await Product.findByIdAndUpdate(req.params.id, req.body, {
      new: true
    });

    if (!updated) return res.status(404).json({ message: "Product not found" });

    res.json({ message: "Product updated", updated });
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
};

// DELETE PRODUCT (Admin)
exports.deleteProduct = async (req, res) => {
  try {
    await Product.findByIdAndDelete(req.params.id);
    res.json({ message: "Product deleted" });
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
};


