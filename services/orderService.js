const Order = require("../models/Order");
const Product = require("../models/Product");
const razorpay = require("../config/razorpay");
const crypto = require("crypto");

const orderService = {
    async createOrder(data = {}) {
        const getOrder = await Order.findOne({
            userId: data.user_id,
            status: "pending",
        }).populate("products.productId");
        let order;
        if (getOrder) {
            const newProduct = data.products[0];
            const product = await Product.findById(newProduct.productId);
            const productIndex = getOrder.products.findIndex(
                (p) => p.productId._id.toString() === newProduct.productId,
            );
            if (productIndex > -1) {
                getOrder.products[productIndex].quantity += newProduct.quantity;
            } else {
                getOrder.products.push(newProduct);
            }
            let total = 0;
            for (const item of getOrder.products) {
                if (item.productId.price) {
                    total += item.productId.price * item.quantity;
                } else {
                    total += product.price * item.quantity;
                }
            }
            getOrder.totalAmount = total;
            order = getOrder;
        } else {
            const product = await Product.findById(data.products[0].productId);
            order = new Order({
                userId: data.user_id,
                products: data.products,
                totalAmount: product.price * data.products[0].quantity,
            });
        }
        await order.save();
        return order;
    },
    async getOrders(data = {}) {
        const orders = await Order.find({
            userId: data.id,
            status: "pending",
        }).populate("products.productId");
        return orders;
    },
    async updateOrderQuantity(data = {}) {
        const { orderId, productId, quantity } = data;
        const order = await Order.findById(orderId).populate("products.productId");
        if (!order) {
            return res.status(404).json({ message: "Order not found" });
        }
        const productIndex = order.products.findIndex(
            (p) => p.productId._id.toString() === productId,
        );
        order.products[productIndex].quantity = quantity;
        let total = 0;
        for (const item of order.products) {
            if (item.productId.price) {
                total += item.productId.price * item.quantity;
            }
        }
        order.totalAmount = total;
        await order.save();
        return order;
    },
    async removeOrderProduct(data = {}) {
        const { orderId, productId } = data;
        const order = await Order.findById(orderId);
        if (!order) {
            return res.status(404).json({
                message: "Order not found",
            });
        }
        order.products = order.products.filter(
            (p) => p.productId.toString() !== productId,
        );
        let total = 0;
        for (const item of order.products) {
            const product = await Product.findById(item.productId);
            if (product) {
                total += product.price * item.quantity;
            }
        }
        order.totalAmount = total;
        await order.save();
        return order;
    },
    async completeOrder(data = {}) {
        const order = await Order.findById(data.id);
        if (!order) {
            return res.status(404).json({ message: "Order not found" });
        }
        const options = {
            amount: order.totalAmount * 100,
            currency: "INR",
            receipt: "receipt_order_" + Date.now(),
        };
        const razorpayOrder = await razorpay.orders.create(options);
        return razorpayOrder;
    },
    async verifyPayment(data = {}) {
        const { razorpay_order_id, razorpay_payment_id, razorpay_signature } =
            data;
        const sign = razorpay_order_id + "|" + razorpay_payment_id;
        const expectedSign = crypto
            .createHmac("sha256", process.env.RAZORPAY_KEY_SECRET)
            .update(sign.toString())
            .digest("hex");
        if (razorpay_signature === expectedSign) {
            await Order.findByIdAndUpdate(data.order_id, {
                status: "completed",
                customer_data: data.customer_data,
            });
            return { message: "Payment Verified" }
        }
        return { message: "Payment Faild" }
    },
    async getCompOrders(data = {}) {
        const getOrder = await Order.find({
            status: "completed",
        }).populate("products.productId");
        return getOrder;
    }

};

module.exports = orderService;