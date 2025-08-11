const Product = require('../models/Product');
const { validationResult } = require('express-validator');

class ProductController {
  // GET /api/products - Get all products with filtering, sorting, and pagination
  static async getAllProducts(req, res) {
    try {
      const {
        category,
        brand,
        minPrice,
        maxPrice,
        search,
        sortBy = 'createdAt',
        sortOrder = 'desc',
        page = 1,
        limit = 10,
        isActive = true
      } = req.query;

      // Build filter object
      const filter = { isActive };

      if (category) {
        filter.category = category;
      }

      if (brand) {
        filter.brand = new RegExp(brand, 'i');
      }

      if (minPrice || maxPrice) {
        filter.price = {};
        if (minPrice) filter.price.$gte = parseFloat(minPrice);
        if (maxPrice) filter.price.$lte = parseFloat(maxPrice);
      }

      if (search) {
        filter.$text = { $search: search };
      }

      // Build sort object
      const sort = {};
      sort[sortBy] = sortOrder === 'asc' ? 1 : -1;

      // Calculate pagination
      const skip = (parseInt(page) - 1) * parseInt(limit);

      // Execute query
      const [products, total] = await Promise.all([
        Product.find(filter)
          .sort(sort)
          .skip(skip)
          .limit(parseInt(limit))
          .lean(),
        Product.countDocuments(filter)
      ]);

      // Calculate pagination info
      const totalPages = Math.ceil(total / parseInt(limit));
      const hasNextPage = page < totalPages;
      const hasPrevPage = page > 1;

      res.status(200).json({
        status: 'success',
        data: {
          products,
          pagination: {
            currentPage: parseInt(page),
            totalPages,
            totalProducts: total,
            hasNextPage,
            hasPrevPage,
            limit: parseInt(limit)
          }
        }
      });
    } catch (error) {
      res.status(500).json({
        status: 'error',
        message: 'Failed to fetch products',
        error: error.message
      });
    }
  }

  // GET /api/products/:id - Get single product by ID
  static async getProductById(req, res) {
    try {
      const { id } = req.params;

      const product = await Product.findById(id);

      if (!product) {
        return res.status(404).json({
          status: 'error',
          message: 'Product not found'
        });
      }

      if (!product.isActive) {
        return res.status(404).json({
          status: 'error',
          message: 'Product is not available'
        });
      }

      res.status(200).json({
        status: 'success',
        data: {
          product
        }
      });
    } catch (error) {
      if (error.name === 'CastError') {
        return res.status(400).json({
          status: 'error',
          message: 'Invalid product ID format'
        });
      }

      res.status(500).json({
        status: 'error',
        message: 'Failed to fetch product',
        error: error.message
      });
    }
  }

  // POST /api/products - Create new product
  static async createProduct(req, res) {
    try {
      // Check for validation errors
      const errors = validationResult(req);
      if (!errors.isEmpty()) {
        return res.status(400).json({
          status: 'error',
          message: 'Validation failed',
          errors: errors.array()
        });
      }

      const productData = req.body;

      // Check if SKU already exists
      const existingSKU = await Product.findOne({ sku: productData.sku.toUpperCase() });
      if (existingSKU) {
        return res.status(409).json({
          status: 'error',
          message: 'Product with this SKU already exists'
        });
      }

      const product = new Product(productData);
      await product.save();

      res.status(201).json({
        status: 'success',
        message: 'Product created successfully',
        data: {
          product
        }
      });
    } catch (error) {
      if (error.name === 'ValidationError') {
        const validationErrors = Object.values(error.errors).map(err => ({
          field: err.path,
          message: err.message
        }));

        return res.status(400).json({
          status: 'error',
          message: 'Validation failed',
          errors: validationErrors
        });
      }

      res.status(500).json({
        status: 'error',
        message: 'Failed to create product',
        error: error.message
      });
    }
  }

  // PUT /api/products/:id - Update product
  static async updateProduct(req, res) {
    try {
      const { id } = req.params;
      const updateData = req.body;

      // Check for validation errors
      const errors = validationResult(req);
      if (!errors.isEmpty()) {
        return res.status(400).json({
          status: 'error',
          message: 'Validation failed',
          errors: errors.array()
        });
      }

      // Check if SKU is being updated and if it conflicts
      if (updateData.sku) {
        const existingSKU = await Product.findOne({
          sku: updateData.sku.toUpperCase(),
          _id: { $ne: id }
        });
        if (existingSKU) {
          return res.status(409).json({
            status: 'error',
            message: 'Product with this SKU already exists'
          });
        }
      }

      const product = await Product.findByIdAndUpdate(
        id,
        updateData,
        { new: true, runValidators: true }
      );

      if (!product) {
        return res.status(404).json({
          status: 'error',
          message: 'Product not found'
        });
      }

      res.status(200).json({
        status: 'success',
        message: 'Product updated successfully',
        data: {
          product
        }
      });
    } catch (error) {
      if (error.name === 'CastError') {
        return res.status(400).json({
          status: 'error',
          message: 'Invalid product ID format'
        });
      }

      if (error.name === 'ValidationError') {
        const validationErrors = Object.values(error.errors).map(err => ({
          field: err.path,
          message: err.message
        }));

        return res.status(400).json({
          status: 'error',
          message: 'Validation failed',
          errors: validationErrors
        });
      }

      res.status(500).json({
        status: 'error',
        message: 'Failed to update product',
        error: error.message
      });
    }
  }

  // DELETE /api/products/:id - Soft delete product
  static async deleteProduct(req, res) {
    try {
      const { id } = req.params;

      const product = await Product.findByIdAndUpdate(
        id,
        { isActive: false },
        { new: true }
      );

      if (!product) {
        return res.status(404).json({
          status: 'error',
          message: 'Product not found'
        });
      }

      res.status(200).json({
        status: 'success',
        message: 'Product deleted successfully'
      });
    } catch (error) {
      if (error.name === 'CastError') {
        return res.status(400).json({
          status: 'error',
          message: 'Invalid product ID format'
        });
      }

      res.status(500).json({
        status: 'error',
        message: 'Failed to delete product',
        error: error.message
      });
    }
  }

  // GET /api/products/categories - Get all unique categories
  static async getCategories(req, res) {
    try {
      const categories = await Product.distinct('category', { isActive: true });

      res.status(200).json({
        status: 'success',
        data: {
          categories
        }
      });
    } catch (error) {
      res.status(500).json({
        status: 'error',
        message: 'Failed to fetch categories',
        error: error.message
      });
    }
  }

  // GET /api/products/brands - Get all unique brands
  static async getBrands(req, res) {
    try {
      const brands = await Product.distinct('brand', { isActive: true });

      res.status(200).json({
        status: 'success',
        data: {
          brands
        }
      });
    } catch (error) {
      res.status(500).json({
        status: 'error',
        message: 'Failed to fetch brands',
        error: error.message
      });
    }
  }
}

module.exports = ProductController;
