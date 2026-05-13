const mongoose = require('mongoose');
const Product = require('./models/Product');
const User = require('./models/User');
require('dotenv').config();

const sampleProducts = [
  {
    name: "iPhone 12 Pro Max",
    description: "Refurbished Apple iPhone 12 Pro Max with 256GB storage",
    category: "smartphones",
    brand: "Apple",
    model: "iPhone 12 Pro Max",
    price: 699,
    originalPrice: 1099,
    condition: "A",
    warranty: 12,
    batteryHealth: 95,
    images: ["https://example.com/iphone12.jpg"],
    specifications: {
      "Storage": "256GB",
      "Color": "Pacific Blue",
      "Display": "6.7-inch Super Retina XDR",
      "Camera": "12MP Triple Camera"
    },
    stock: 5,
    rating: 4.5,
    reviewCount: 23,
    tags: ["flagship", "premium", "camera"]
  },
  {
    name: "MacBook Air M1",
    description: "Refurbished Apple MacBook Air with M1 chip, 8GB RAM, 256GB SSD",
    category: "laptops",
    brand: "Apple",
    model: "MacBook Air M1",
    price: 899,
    originalPrice: 999,
    condition: "B",
    warranty: 6,
    batteryHealth: 88,
    images: ["https://example.com/macbook-air.jpg"],
    specifications: {
      "Processor": "Apple M1",
      "RAM": "8GB",
      "Storage": "256GB SSD",
      "Display": "13.3-inch Retina"
    },
    stock: 3,
    rating: 4.7,
    reviewCount: 45,
    tags: ["ultrabook", "apple-silicon", "lightweight"]
  },
  {
    name: "Samsung Galaxy S21",
    description: "Refurbished Samsung Galaxy S21 with 128GB storage",
    category: "smartphones",
    brand: "Samsung",
    model: "Galaxy S21",
    price: 399,
    originalPrice: 799,
    condition: "B",
    warranty: 9,
    batteryHealth: 85,
    images: ["https://example.com/galaxy-s21.jpg"],
    specifications: {
      "Storage": "128GB",
      "Color": "Phantom Gray",
      "Display": "6.2-inch Dynamic AMOLED",
      "Camera": "12MP Triple Camera"
    },
    stock: 8,
    rating: 4.2,
    reviewCount: 67,
    tags: ["android", "camera", "affordable"]
  },
  {
    name: "Dell XPS 13",
    description: "Refurbished Dell XPS 13 with Intel i7, 16GB RAM, 512GB SSD",
    category: "laptops",
    brand: "Dell",
    model: "XPS 13",
    price: 799,
    originalPrice: 1299,
    condition: "A",
    warranty: 12,
    batteryHealth: 92,
    images: ["https://example.com/dell-xps13.jpg"],
    specifications: {
      "Processor": "Intel Core i7",
      "RAM": "16GB",
      "Storage": "512GB SSD",
      "Display": "13.3-inch FHD+"
    },
    stock: 4,
    rating: 4.6,
    reviewCount: 34,
    tags: ["business", "ultrabook", "premium"]
  },
  {
    name: "Sony WH-1000XM4",
    description: "Refurbished Sony WH-1000XM4 Wireless Noise Cancelling Headphones",
    category: "headphones",
    brand: "Sony",
    model: "WH-1000XM4",
    price: 249,
    originalPrice: 349,
    condition: "A",
    warranty: 12,
    images: ["https://example.com/sony-wh1000xm4.jpg"],
    specifications: {
      "Type": "Over-ear",
      "Connectivity": "Wireless",
      "Battery Life": "30 hours",
      "Noise Cancellation": "Yes"
    },
    stock: 12,
    rating: 4.8,
    reviewCount: 156,
    tags: ["wireless", "noise-cancelling", "premium"]
  },
  {
    name: "iPad Air 4th Gen",
    description: "Refurbished Apple iPad Air with 64GB storage",
    category: "tablets",
    brand: "Apple",
    model: "iPad Air (4th Gen)",
    price: 499,
    originalPrice: 599,
    condition: "B",
    warranty: 6,
    batteryHealth: 90,
    images: ["https://example.com/ipad-air.jpg"],
    specifications: {
      "Storage": "64GB",
      "Display": "10.9-inch Liquid Retina",
      "Chip": "Apple M1",
      "Camera": "12MP rear, 7MP front"
    },
    stock: 6,
    rating: 4.4,
    reviewCount: 78,
    tags: ["tablet", "apple-pencil", "versatile"]
  },
  {
    name: "Apple Watch Series 6",
    description: "Refurbished Apple Watch Series 6 with GPS and 40mm case",
    category: "smartwatches",
    brand: "Apple",
    model: "Watch Series 6",
    price: 249,
    originalPrice: 399,
    condition: "B",
    warranty: 6,
    batteryHealth: 90,
    images: ["https://example.com/apple-watch-series-6.jpg"],
    specifications: {
      "Case Size": "40mm",
      "Connectivity": "GPS",
      "Display": "Always-On Retina",
      "Health Features": "ECG, Blood Oxygen"
    },
    stock: 10,
    rating: 4.3,
    reviewCount: 54,
    tags: ["fitness", "wearable", "health"]
  },
  {
    name: "Nintendo Switch OLED",
    description: "Refurbished Nintendo Switch OLED console with dock and Joy-Cons",
    category: "gaming-consoles",
    brand: "Nintendo",
    model: "Switch OLED",
    price: 279,
    originalPrice: 349,
    condition: "A",
    warranty: 12,
    images: ["https://example.com/switch-oled.jpg"],
    specifications: {
      "Storage": "64GB",
      "Display": "7-inch OLED",
      "Connectivity": "Wi-Fi, Bluetooth",
      "Battery Life": "4.5 - 9 hours"
    },
    stock: 7,
    rating: 4.7,
    reviewCount: 82,
    tags: ["gaming", "portable", "family"]
  },
  {
    name: "Canon EOS Rebel T7",
    description: "Refurbished Canon DSLR camera with 18-55mm lens",
    category: "cameras",
    brand: "Canon",
    model: "EOS Rebel T7",
    price: 349,
    originalPrice: 499,
    condition: "B",
    warranty: 6,
    images: ["https://example.com/canon-rebel-t7.jpg"],
    specifications: {
      "Sensor": "24.1MP APS-C",
      "Lens": "18-55mm",
      "Video": "1080p",
      "ISO Range": "100-6400"
    },
    stock: 5,
    rating: 4.1,
    reviewCount: 29,
    tags: ["photography", "dslr", "beginner"]
  },
  {
    name: "Google Pixel 6",
    description: "Refurbished Google Pixel 6 with 128GB storage",
    category: "smartphones",
    brand: "Google",
    model: "Pixel 6",
    price: 329,
    originalPrice: 599,
    condition: "B",
    warranty: 9,
    batteryHealth: 89,
    images: ["https://example.com/pixel-6.jpg"],
    specifications: {
      "Storage": "128GB",
      "Color": "Stormy Black",
      "Display": "6.4-inch AMOLED",
      "Camera": "50MP Dual Camera"
    },
    stock: 9,
    rating: 4.3,
    reviewCount: 52,
    tags: ["android", "google", "camera"]
  },
  {
    name: "HP Pavilion Gaming Laptop",
    description: "Refurbished HP Pavilion Gaming Laptop with Ryzen 5, 16GB RAM, 512GB SSD",
    category: "laptops",
    brand: "HP",
    model: "Pavilion Gaming",
    price: 649,
    originalPrice: 999,
    condition: "B",
    warranty: 9,
    batteryHealth: 87,
    images: ["https://example.com/hp-pavilion-gaming.jpg"],
    specifications: {
      "Processor": "AMD Ryzen 5",
      "RAM": "16GB",
      "Storage": "512GB SSD",
      "Graphics": "NVIDIA GTX 1650"
    },
    stock: 6,
    rating: 4.0,
    reviewCount: 40,
    tags: ["gaming", "budget", "performance"]
  },
  {
    name: "Bose QuietComfort 35 II",
    description: "Refurbished Bose QuietComfort 35 II Wireless Noise Cancelling Headphones",
    category: "headphones",
    brand: "Bose",
    model: "QuietComfort 35 II",
    price: 199,
    originalPrice: 299,
    condition: "A",
    warranty: 12,
    images: ["https://example.com/bose-qc35ii.jpg"],
    specifications: {
      "Type": "Over-ear",
      "Connectivity": "Wireless",
      "Battery Life": "20 hours",
      "Noise Cancellation": "Yes"
    },
    stock: 10,
    rating: 4.6,
    reviewCount: 98,
    tags: ["noise-cancelling", "travel", "comfort"]
  }
];

const sampleUsers = [
  {
    name: 'Admin User',
    email: 'admin@example.com',
    password: 'admin123',
    role: 'admin'
  },
  {
    name: 'John Doe',
    email: 'john@example.com',
    password: 'password123',
    role: 'user',
    preferences: {
      budget: 600,
      brands: ['Apple', 'Samsung'],
      categories: ['smartphones', 'laptops']
    }
  },
  {
    name: 'Jane Smith',
    email: 'jane@example.com',
    password: 'password123',
    role: 'user',
    preferences: {
      budget: 300,
      brands: ['Sony', 'Bose'],
      categories: ['headphones', 'tablets']
    }
  }
];

const seedDatabase = async () => {
  try {
    await mongoose.connect(process.env.MONGODB_URI);
    console.log('Connected to MongoDB');

    // Clear existing data
    await Product.deleteMany({});
    await User.deleteMany({});
    console.log('Cleared existing products and users');

    // Insert sample products
    await Product.insertMany(sampleProducts);
    console.log('Sample products inserted');

    // Insert sample users
    await Promise.all(sampleUsers.map(user => User.create(user)));
    console.log('Sample users created');

    console.log('Database seeded successfully');
    process.exit(0);
  } catch (error) {
    console.error('Error seeding database:', error);
    process.exit(1);
  }
};

seedDatabase();