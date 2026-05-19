const Product = require("../models/Product");

const productService = {
    async getProducts(data = {}) {
        const products = await Product.find({ status: { $ne: "inactive" } });
        return products;
    },
    async getAllProducts() {
        const products = await Product.find({ "status": "active" });
        return products;
    },
    async createProduct(data = {}) {
        const product = await Product.create(data);
        return product;
    },
    async updateProduct(data = {}) {
        const product = await Product.findByIdAndUpdate(
            data._id,
            {
                name: data.name,
                image: data.image,
                status: data.status,
                price: Number(data.price),
                inventory: Number(data.inventory),
            },
            { returnDocument: "after" }
        );
        return product;
    },
    async deleteProduct(data = {}) {
        const product = await Product.deleteOne({ _id: data.id });
        return product;
    },
    async getProductById(data = {}) {
        const product = await Product.findById(data.id);
        return product;
    }
};

module.exports = productService;