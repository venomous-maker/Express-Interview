const { body } = require('express-validator');

const productValidation = {
  // Validation rules for creating a product
  createProduct: [
    body('name')
      .trim()
      .isLength({ min: 1, max: 100 })
      .withMessage('Product name must be between 1 and 100 characters'),

    body('description')
      .trim()
      .isLength({ min: 1, max: 1000 })
      .withMessage('Description must be between 1 and 1000 characters'),

    body('price')
      .isFloat({ min: 0 })
      .withMessage('Price must be a positive number'),

    body('category')
      .isIn(['Electronics', 'Apparel', 'Home & Garden', 'Sports', 'Books', 'Beauty', 'Automotive', 'Toys'])
      .withMessage('Invalid category'),

    body('brand')
      .trim()
      .isLength({ min: 1 })
      .withMessage('Brand is required'),

    body('sku')
      .trim()
      .isLength({ min: 1 })
      .withMessage('SKU is required')
      .isAlphanumeric()
      .withMessage('SKU must contain only alphanumeric characters'),

    body('stock')
      .isInt({ min: 0 })
      .withMessage('Stock must be a non-negative integer'),

    body('images')
      .optional()
      .isArray()
      .withMessage('Images must be an array'),

    body('images.*.url')
      .optional()
      .isURL()
      .withMessage('Image URL must be valid'),

    body('discountPrice')
      .optional()
      .isFloat({ min: 0 })
      .withMessage('Discount price must be a positive number'),

    body('dimensions.weight')
      .optional()
      .isFloat({ min: 0 })
      .withMessage('Weight must be a positive number'),

    body('tags')
      .optional()
      .isArray()
      .withMessage('Tags must be an array'),

    body('tags.*')
      .optional()
      .trim()
      .isLength({ min: 1 })
      .withMessage('Tag cannot be empty')
  ],

  // Validation rules for updating a product
  updateProduct: [
    body('name')
      .optional()
      .trim()
      .isLength({ min: 1, max: 100 })
      .withMessage('Product name must be between 1 and 100 characters'),

    body('description')
      .optional()
      .trim()
      .isLength({ min: 1, max: 1000 })
      .withMessage('Description must be between 1 and 1000 characters'),

    body('price')
      .optional()
      .isFloat({ min: 0 })
      .withMessage('Price must be a positive number'),

    body('category')
      .optional()
      .isIn(['Electronics', 'Apparel', 'Home & Garden', 'Sports', 'Books', 'Beauty', 'Automotive', 'Toys'])
      .withMessage('Invalid category'),

    body('brand')
      .optional()
      .trim()
      .isLength({ min: 1 })
      .withMessage('Brand cannot be empty'),

    body('sku')
      .optional()
      .trim()
      .isLength({ min: 1 })
      .withMessage('SKU cannot be empty')
      .isAlphanumeric()
      .withMessage('SKU must contain only alphanumeric characters'),

    body('stock')
      .optional()
      .isInt({ min: 0 })
      .withMessage('Stock must be a non-negative integer'),

    body('images')
      .optional()
      .isArray()
      .withMessage('Images must be an array'),

    body('images.*.url')
      .optional()
      .isURL()
      .withMessage('Image URL must be valid'),

    body('discountPrice')
      .optional()
      .isFloat({ min: 0 })
      .withMessage('Discount price must be a positive number'),

    body('dimensions.weight')
      .optional()
      .isFloat({ min: 0 })
      .withMessage('Weight must be a positive number'),

    body('tags')
      .optional()
      .isArray()
      .withMessage('Tags must be an array'),

    body('tags.*')
      .optional()
      .trim()
      .isLength({ min: 1 })
      .withMessage('Tag cannot be empty')
  ]
};

module.exports = productValidation;
