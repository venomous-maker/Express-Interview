# Product API - E-commerce Platform

A professional RESTful API for managing products in an e-commerce platform built with Express.js and MongoDB.

## Features

- **Complete CRUD Operations** - Create, Read, Update, Delete products
- **Advanced Filtering** - Filter by category, brand, price range, and search
- **Pagination & Sorting** - Efficient data retrieval with pagination
- **Input Validation** - Comprehensive validation using express-validator
- **Professional Error Handling** - Structured error responses
- **Database Seeding** - Sample data for testing
- **Security** - Helmet, CORS, and compression middleware
- **MongoDB Integration** - Mongoose ODM with advanced schemas

## API Endpoints

### Products

| Method | Endpoint | Description | Query Parameters |
|--------|----------|-------------|------------------|
| GET | `/api/products` | Get all products | `category`, `brand`, `minPrice`, `maxPrice`, `search`, `sortBy`, `sortOrder`, `page`, `limit` |
| GET | `/api/products/:id` | Get single product | - |
| POST | `/api/products` | Create new product | - |
| PUT | `/api/products/:id` | Update product | - |
| DELETE | `/api/products/:id` | Soft delete product | - |
| GET | `/api/products/categories` | Get all categories | - |
| GET | `/api/products/brands` | Get all brands | - |

### Health Check

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/health` | API health status |

## Installation & Setup

### Prerequisites
- Node.js (v14 or higher)
- MongoDB (v4.4 or higher)

### Installation

1. **Clone and install dependencies:**
```bash
npm install
```

2. **Environment Configuration:**
Create a `.env` file in the root directory:
```env
PORT=3000
NODE_ENV=development
MONGODB_URI=mongodb://localhost:27017/ecommerce_api
DB_NAME=ecommerce_api
```

3. **Start MongoDB:**
```bash
# Using MongoDB service
sudo systemctl start mongod

# Or using Docker
docker run -d -p 27017:27017 --name mongodb mongo:latest
```

4. **Seed the Database:**
```bash
npm run seed
```

5. **Start the Server:**
```bash
# Development mode
npm run dev

# Production mode
npm start
```

## API Usage Examples

### Get All Products
```bash
GET /api/products
```

### Filter Products by Category
```bash
GET /api/products?category=Apparel
```

### Filter with Multiple Parameters
```bash
GET /api/products?category=Electronics&minPrice=100&maxPrice=1000&sortBy=price&sortOrder=asc&page=1&limit=5
```

### Search Products
```bash
GET /api/products?search=iPhone
```

### Get Single Product
```bash
GET /api/products/64a7b8c9d1e2f3a4b5c6d7e8
```

### Create New Product
```bash
POST /api/products
Content-Type: application/json

{
  "name": "MacBook Pro 14",
  "description": "Apple MacBook Pro with M3 chip",
  "price": 1999.99,
  "category": "Electronics",
  "brand": "Apple",
  "sku": "MBP14M3512",
  "stock": 25,
  "images": [
    {
      "url": "https://example.com/macbook-1.jpg",
      "alt": "MacBook Pro front view"
    }
  ],
  "tags": ["laptop", "apple", "m3", "professional"]
}
```

## Response Format

### Success Response
```json
{
  "status": "success",
  "data": {
    "products": [...],
    "pagination": {
      "currentPage": 1,
      "totalPages": 5,
      "totalProducts": 50,
      "hasNextPage": true,
      "hasPrevPage": false,
      "limit": 10
    }
  }
}
```

### Error Response
```json
{
  "status": "error",
  "message": "Product not found"
}
```

### Validation Error Response
```json
{
  "status": "error",
  "message": "Validation failed",
  "errors": [
    {
      "field": "price",
      "message": "Price must be a positive number"
    }
  ]
}
```

## Product Schema

```javascript
{
  name: String,           // Required, 1-100 chars
  description: String,    // Required, 1-1000 chars
  price: Number,          // Required, positive
  discountPrice: Number,  // Optional, must be < price
  category: String,       // Required, enum values
  brand: String,          // Required
  sku: String,           // Required, unique, alphanumeric
  stock: Number,         // Required, non-negative integer
  images: [{
    url: String,         // Required, valid URL
    alt: String          // Optional
  }],
  specifications: Map,   // Key-value pairs
  tags: [String],       // Array of strings
  rating: {
    average: Number,    // 0-5
    count: Number       // Non-negative
  },
  dimensions: {
    length: Number,
    width: Number,
    height: Number,
    weight: Number
  },
  isActive: Boolean,    // Default: true
  createdAt: Date,      // Auto-generated
  updatedAt: Date       // Auto-generated
}
```

## Available Categories

- Electronics
- Apparel
- Home & Garden
- Sports
- Books
- Beauty
- Automotive
- Toys

## 🔧 Query Parameters

### Filtering
- `category` - Filter by product category
- `brand` - Filter by brand name (case-insensitive)
- `minPrice` - Minimum price filter
- `maxPrice` - Maximum price filter
- `search` - Text search across name, description, brand, and tags
- `isActive` - Filter by active status (default: true)

### Sorting
- `sortBy` - Sort field (default: createdAt)
- `sortOrder` - Sort direction: 'asc' or 'desc' (default: desc)

### Pagination
- `page` - Page number (default: 1)
- `limit` - Items per page (default: 10)

## Security Features

- **Helmet** - Security headers
- **CORS** - Cross-origin resource sharing
- **Input Validation** - express-validator
- **Error Handling** - Centralized error management
- **Soft Delete** - Products are deactivated, not permanently deleted

## Testing

The API includes comprehensive sample data with 10 products across different categories. Use the seeder to populate your database with realistic test data.

## Development Notes

- Uses Mongoose ODM for MongoDB interactions
- Implements soft delete (isActive flag)
- Text indexing for search functionality
- Virtual fields for calculated values
- Comprehensive validation at both schema and route levels
- Professional error handling and logging

## Status Codes

- `200` - Success
- `201` - Created
- `400` - Bad Request / Validation Error
- `404` - Not Found
- `409` - Conflict (duplicate SKU)
- `500` - Internal Server Error

## License

MIT License
