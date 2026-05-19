const orderService = require("../services/orderService");

const createOrder = async (req, res) => {
  try {
    const result = await orderService.createOrder(req.body);
    return res.status(201).json(result);
  } catch (error) {
    console.error("Error creating order:", error);
    return res.status(500).json({ message: "Failed to create order" });
  }
};

const getOrders = async (req, res) => {
  try {
    if (!req.body.id) {
      return res.status(404).json({
        message: "id not found",
      });
    }
    const result = await orderService.getOrders(req.body);
    return res.status(200).json(result);
  } catch (error) {
    console.error("Error fetching orders:", error);
    return res.status(500).json({ message: "Failed to fetch orders" });
  }
};

const updateOrderQuantity = async (req, res) => {
  try {
    const result = await orderService.updateOrderQuantity(req.body);
    return res.status(200).json({ message: "Order updated successfully", result });
  } catch (error) {
    console.error("Error updating order:", error);
    return res.status(500).json({ message: "Failed to update order" });
  }
};

const removeOrderProduct = async (req, res) => {
  try {
    const result = await orderService.removeOrderProduct(req.body);
    return res.status(200).json({
      message: "Product removed successfully",
      result,
    });
  } catch (error) {
    console.error("Remove Product Error:", error);
    return res.status(500).json({
      message: error.message,
    });
  }
};

const completeOrder = async (req, res) => {
  try {
    if (!req.body.id) {
      return res.status(400).json({ message: "id is required" });
    }
    const result = await orderService.completeOrder(req.body);
     return res
      .status(200)
      .json({ ...result, key_id: process.env.RAZORPAY_KEY_ID });
  } catch (error) {
    return res.status(500).json({
      message: error.message,
    });
  }
};

const verifyPayment = async (req, res) => {
  try {
    const result = await orderService.verifyPayment(req.body);
    return res.json(result);
  } catch (error) {
    return res.status(500).json({
      message: error.message,
    });
  }
};

const getCompOrders = async (req, res) => {
  try {
    const result = await orderService.getCompOrders(req.body);
    return res.json(result);
  } catch (error) {
    return res.status(500).json({
      message: error.message,
    });
  }
};

module.exports = {
  createOrder,
  getOrders,
  updateOrderQuantity,
  removeOrderProduct,
  completeOrder,
  verifyPayment,
  getCompOrders,
};
