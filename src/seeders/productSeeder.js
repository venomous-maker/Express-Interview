const mongoose = require('mongoose');
const Product = require('../models/Product');
require('dotenv').config();

const sampleProducts = [
  {
    name: "iPhone 15 Pro",
    description: "The latest iPhone with A17 Pro chip, titanium design, and advanced camera system. Features include 6.1-inch Super Retina XDR display, Pro camera system with 48MP Main camera, and up to 29 hours of video playback.",
    price: 999.99,
    discountPrice: 899.99,
    category: "Electronics",
    brand: "Apple",
    sku: "IPH15PRO128",
    stock: 50,
    images: [
      {
        url: "https://example.com/iphone15pro-1.jpg",
        alt: "iPhone 15 Pro front view"
      },
      {
        url: "https://example.com/iphone15pro-2.jpg",
        alt: "iPhone 15 Pro back view"
      }
    ],
    specifications: new Map([
      ["Display", "6.1-inch Super Retina XDR"],
      ["Chip", "A17 Pro"],
      ["Storage", "128GB"],
      ["Camera", "48MP Pro camera system"],
      ["Battery", "Up to 29 hours video playback"]
    ]),
    tags: ["smartphone", "ios", "5g", "wireless-charging"],
    rating: {
      average: 4.8,
      count: 1247
    },
    dimensions: {
      length: 146.6,
      width: 70.6,
      height: 8.25,
      weight: 187
    }
  },
  {
    name: "Samsung Galaxy S24 Ultra",
    description: "Premium Android smartphone with S Pen, 200MP camera, and AI-powered features. Built with titanium frame and Gorilla Glass Armor for ultimate durability.",
    price: 1199.99,
    category: "Electronics",
    brand: "Samsung",
    sku: "SGS24ULTRA256",
    stock: 35,
    images: [
      {
        url: "https://example.com/galaxy-s24-ultra-1.jpg",
        alt: "Galaxy S24 Ultra front view"
      }
    ],
    specifications: new Map([
      ["Display", "6.8-inch Dynamic AMOLED 2X"],
      ["Processor", "Snapdragon 8 Gen 3"],
      ["Storage", "256GB"],
      ["Camera", "200MP main camera"],
      ["S Pen", "Included"]
    ]),
    tags: ["android", "s-pen", "photography", "5g"],
    rating: {
      average: 4.7,
      count: 892
    },
    dimensions: {
      length: 162.3,
      width: 79.0,
      height: 8.6,
      weight: 232
    }
  },
  {
    name: "Nike Air Max 270",
    description: "Lifestyle sneakers featuring Nike's largest heel Air unit for all-day comfort. Modern design with breathable mesh upper and bold colorways.",
    price: 150.00,
    discountPrice: 120.00,
    category: "Apparel",
    brand: "Nike",
    sku: "NIKE270BLK42",
    stock: 75,
    images: [
      {
        url: "https://example.com/nike-air-max-270-1.jpg",
        alt: "Nike Air Max 270 side view"
      }
    ],
    specifications: new Map([
      ["Size", "US 9 / EU 42"],
      ["Color", "Black/White"],
      ["Material", "Mesh and synthetic"],
      ["Technology", "Air Max cushioning"]
    ]),
    tags: ["sneakers", "running", "lifestyle", "air-max"],
    rating: {
      average: 4.5,
      count: 2103
    },
    dimensions: {
      length: 30.0,
      width: 11.0,
      height: 10.0,
      weight: 320
    }
  },
  {
    name: "Levi's 501 Original Jeans",
    description: "The original blue jean since 1873. Classic straight fit with button fly and signature arcuate stitching. Made from 100% cotton denim.",
    price: 89.99,
    category: "Apparel",
    brand: "Levi's",
    sku: "LEVI501BLUE32",
    stock: 120,
    images: [
      {
        url: "https://example.com/levis-501-1.jpg",
        alt: "Levi's 501 jeans front view"
      }
    ],
    specifications: new Map([
      ["Fit", "Straight"],
      ["Rise", "Mid"],
      ["Material", "100% Cotton"],
      ["Wash", "Medium Blue"],
      ["Size", "32x34"]
    ]),
    tags: ["jeans", "denim", "classic", "casual"],
    rating: {
      average: 4.6,
      count: 3456
    }
  },
  {
    name: "Sony WH-1000XM5 Headphones",
    description: "Industry-leading noise canceling wireless headphones with 30-hour battery life. Premium sound quality with LDAC and Hi-Res Audio support.",
    price: 399.99,
    discountPrice: 299.99,
    category: "Electronics",
    brand: "Sony",
    sku: "SONYWH1000XM5",
    stock: 40,
    images: [
      {
        url: "https://example.com/sony-wh1000xm5-1.jpg",
        alt: "Sony WH-1000XM5 headphones"
      }
    ],
    specifications: new Map([
      ["Type", "Over-ear wireless"],
      ["Battery", "30 hours"],
      ["Noise Canceling", "Active"],
      ["Connectivity", "Bluetooth 5.2"],
      ["Weight", "250g"]
    ]),
    tags: ["headphones", "wireless", "noise-canceling", "premium"],
    rating: {
      average: 4.9,
      count: 567
    },
    dimensions: {
      length: 26.0,
      width: 20.0,
      height: 8.0,
      weight: 250
    }
  },
  {
    name: "Instant Pot Duo 7-in-1",
    description: "Multi-use programmable pressure cooker that replaces 7 kitchen appliances. Pressure cook, slow cook, rice cooker, yogurt maker, steamer, sauté pan, and warmer.",
    price: 99.99,
    discountPrice: 79.99,
    category: "Home & Garden",
    brand: "Instant Pot",
    sku: "INSTPOTDUO6QT",
    stock: 60,
    images: [
      {
        url: "https://example.com/instant-pot-duo-1.jpg",
        alt: "Instant Pot Duo pressure cooker"
      }
    ],
    specifications: new Map([
      ["Capacity", "6 Quart"],
      ["Functions", "7-in-1"],
      ["Material", "Stainless steel"],
      ["Programs", "13 smart programs"],
      ["Safety", "10+ safety features"]
    ]),
    tags: ["kitchen", "pressure-cooker", "multi-use", "cooking"],
    rating: {
      average: 4.7,
      count: 12543
    },
    dimensions: {
      length: 33.0,
      width: 31.7,
      height: 32.5,
      weight: 5400
    }
  },
  {
    name: "Wilson Pro Staff Tennis Racket",
    description: "Professional tennis racket used by top players. Features Countervail technology for enhanced feel and control. Perfect for advanced players.",
    price: 249.99,
    category: "Sports",
    brand: "Wilson",
    sku: "WILPROSTF97",
    stock: 25,
    images: [
      {
        url: "https://example.com/wilson-prostaff-1.jpg",
        alt: "Wilson Pro Staff tennis racket"
      }
    ],
    specifications: new Map([
      ["Head Size", "97 sq in"],
      ["Weight", "315g"],
      ["String Pattern", "16x19"],
      ["Length", "27 inches"],
      ["Technology", "Countervail"]
    ]),
    tags: ["tennis", "racket", "professional", "sports"],
    rating: {
      average: 4.8,
      count: 234
    },
    dimensions: {
      length: 68.6,
      width: 24.0,
      height: 3.0,
      weight: 315
    }
  },
  {
    name: "The Psychology of Money",
    description: "Timeless lessons on wealth, greed, and happiness by Morgan Housel. Explores how psychology affects financial decisions through compelling stories.",
    price: 16.99,
    category: "Books",
    brand: "Harriman House",
    sku: "PSYCHMONEY2020",
    stock: 150,
    images: [
      {
        url: "https://example.com/psychology-money-book.jpg",
        alt: "The Psychology of Money book cover"
      }
    ],
    specifications: new Map([
      ["Pages", "256"],
      ["Publisher", "Harriman House"],
      ["Language", "English"],
      ["ISBN", "978-0857197689"],
      ["Format", "Paperback"]
    ]),
    tags: ["finance", "psychology", "investing", "personal-development"],
    rating: {
      average: 4.9,
      count: 8765
    }
  },
  {
    name: "Fenty Beauty Gloss Bomb",
    description: "Universal lip luminizer that delivers explosive shine in a non-sticky formula. Enriched with shea butter for comfort and cushiony feel.",
    price: 19.00,
    category: "Beauty",
    brand: "Fenty Beauty",
    sku: "FENTYGLOSS01",
    stock: 200,
    images: [
      {
        url: "https://example.com/fenty-gloss-bomb.jpg",
        alt: "Fenty Beauty Gloss Bomb"
      }
    ],
    specifications: new Map([
      ["Volume", "9ml"],
      ["Shade", "Fu$$y (universal clear)"],
      ["Finish", "High shine"],
      ["Key Ingredient", "Shea butter"],
      ["Cruelty Free", "Yes"]
    ]),
    tags: ["lip-gloss", "makeup", "beauty", "universal"],
    rating: {
      average: 4.6,
      count: 1892
    }
  },
  {
    name: "Tesla Model Y Floor Mats",
    description: "All-weather floor mats designed specifically for Tesla Model Y. Made from durable TPE material with raised edges for maximum protection.",
    price: 159.99,
    discountPrice: 129.99,
    category: "Automotive",
    brand: "Tesla",
    sku: "TESLAMATSY2023",
    stock: 30,
    images: [
      {
        url: "https://example.com/tesla-floor-mats.jpg",
        alt: "Tesla Model Y floor mats"
      }
    ],
    specifications: new Map([
      ["Compatibility", "Tesla Model Y 2020-2024"],
      ["Material", "TPE (Thermoplastic Elastomer)"],
      ["Color", "Black"],
      ["Coverage", "Front and rear rows"],
      ["Features", "Raised edges, easy clean"]
    ]),
    tags: ["tesla", "floor-mats", "automotive", "accessories"],
    rating: {
      average: 4.7,
      count: 456
    }
  }
];

const seedDatabase = async () => {
  try {
    // Connect to MongoDB
    await mongoose.connect(process.env.MONGODB_URI, {
      useNewUrlParser: true,
      useUnifiedTopology: true,
    });

    console.log('📁 Connected to MongoDB');

    // Clear existing products
    await Product.deleteMany({});
    console.log('🗑️  Cleared existing products');

    // Insert sample products
    const products = await Product.insertMany(sampleProducts);
    console.log(`✅ Successfully seeded ${products.length} products`);

    // Display summary
    const categoryCount = await Product.aggregate([
      {
        $group: {
          _id: '$category',
          count: { $sum: 1 }
        }
      },
      {
        $sort: { count: -1 }
      }
    ]);

    console.log('\n📊 Products by Category:');
    categoryCount.forEach(cat => {
      console.log(`   ${cat._id}: ${cat.count} products`);
    });

    console.log('\n🚀 Database seeding completed successfully!');
    process.exit(0);

  } catch (error) {
    console.error('❌ Error seeding database:', error);
    process.exit(1);
  }
};

// Run the seeder
seedDatabase();
