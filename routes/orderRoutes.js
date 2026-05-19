const express = require("express");
const middleware = require("../middleware/middlewareAuth");

const {createOrder,getOrders,updateOrderQuantity,removeOrderProduct,completeOrder,verifyPayment,getCompOrders} = require("../controllers/orderController");

const router = express.Router();
router.post("/createOrder", createOrder);
router.post("/getOrders", getOrders);
router.get("/getCompOrders",middleware("admin"), getCompOrders);
router.post("/updateOrderQuantity", updateOrderQuantity);
router.post("/removeOrderProduct", removeOrderProduct);
router.post("/completeOrder", completeOrder);
router.post("/verifyPayment", verifyPayment);

module.exports = router;