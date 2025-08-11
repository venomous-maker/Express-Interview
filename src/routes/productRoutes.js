const express = require('express');
const router = express.Router();
const ProductController = require('../controllers/productController');
const productValidation = require('../middleware/validation');

// GET /api/products/categories - Get all categories
router.get('/categories', ProductController.getCategories);

// GET /api/products/brands - Get all brands
router.get('/brands', ProductController.getBrands);

// GET /api/products - Get all products (with filtering)
router.get('/', ProductController.getAllProducts);

// GET /api/products/:id - Get single product by ID
router.get('/:id', ProductController.getProductById);

// POST /api/products - Create new product
router.post('/', productValidation.createProduct, ProductController.createProduct);

// PUT /api/products/:id - Update product
router.put('/:id', productValidation.updateProduct, ProductController.updateProduct);

// DELETE /api/products/:id - Soft delete product
router.delete('/:id', ProductController.deleteProduct);

module.exports = router;
