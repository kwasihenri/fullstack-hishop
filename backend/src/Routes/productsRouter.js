
const express = require('express');
// const testProducts = require('../models/testProducts.js');
const { getAllProducts, getProductById, updateProductById, deleteProductById, createProduct, getProductsWithOffsetAndQty } = require('../Controllers/productsController.js');
const productRouter = express.Router();

productRouter.get('/', getAllProducts);
productRouter.get('/:id', getProductById);
productRouter.put('/:id', updateProductById);
productRouter.delete('/:id', deleteProductById);
productRouter.post('/', createProduct);
productRouter.get('/:offset/:qty', getProductsWithOffsetAndQty);

module.exports = productRouter;



