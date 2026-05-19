const productService = require("../services/productService");

var getProducts = async (req, res) => {
  try {
    const result = await  productService.getProducts(req)
    return res.json(result)
  } catch (error) {
    return res.status(400).json({ message: error.message });
  }
};

var getAllProducts = async (req, res) => {
  try {
    const result = await productService.getAllProducts()
    return res.json(result);
  } catch (error) {
    return res.status(400).json({ message: error.message });
  }
};

var createProduct = async (req, res) => {
  try {
    if (!req.body.name || !req.body.image || !req.body.price || !req.body.inventory) {
      return res.status(400).json({ message: "All fields are required" });
    }
    const result = await productService.createProduct(req.body)
    return res.json(result);
  } catch (error) {
    return res.status(400).json({ message: error.message });
  }
};

var updateProduct = async (req, res) => {
  try {
     if (!req.body._id) {
      return res.status(400).json({ message: "id missing" });
    }
    const result = await productService.updateProduct(req.body)
    if (!result) {
      return res.status(404).json({ message: "Product not found" });
    }
    return res.json(result);
  } catch (error) {
    return res.status(400).json({ message: error.message });
  }
};

var deleteProduct = async (req, res) => {
  try {
    if (!req.body.id) {
      return res.status(400).json({ message: "id missing" });
    }
    const result = await productService.deleteProduct(req.body)
    if (!result) {
      return res.status(404).json({ message: "Product not found" });
    }
    return res.json({ message: "Product deleted successfully" });
  } catch (error) {
    return res.status(400).json({ message: error.message });
  }
};

const getProductById = async (req, res) => {
  try {
    if (!req.body.id) {
      return res.status(400).json({ message: "id missing" });
    }
    const result = await productService.getProductById(req.body)
    if (!result) {
      return res.status(404).json({
        message:
          "Product not found",
      });
    }
    return res.json(result);
  } catch (error) {
    return res.status(500).json({
      message:
        error.message,
    });
  }
};

module.exports = { getProducts, createProduct, updateProduct, deleteProduct, getAllProducts, getProductById };