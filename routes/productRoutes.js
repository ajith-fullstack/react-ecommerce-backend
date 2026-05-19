const express = require("express");
const router = express.Router();

const {getProducts,getAllProducts,createProduct,updateProduct,deleteProduct,getProductById} = require("../controllers/productController");

const middleware = require("../middleware/middlewareAuth");

router.get("/getProducts",middleware("admin"), getProducts);
router.get("/getAllProducts", getAllProducts);
router.post("/getProductById", getProductById);
router.post("/createProduct", middleware("admin"), createProduct);
router.post("/updateProduct", middleware("admin"), updateProduct);
router.post("/deleteProduct", middleware("admin"), deleteProduct);

module.exports = router;