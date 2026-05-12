const mongoose = require('mongoose');
const dotenv = require('dotenv');
const Product = require('./models/Product');

dotenv.config();

const demoProducts = [
  // Outdoor & Camping
  {
    name: "Wildcraft 60L Trekking Backpack",
    price: 3499,
    discountPrice: 2299,
    description: "Heavy duty waterproof backpack with multiple compartments and rain cover.",
    category: "Backpack",
    stock: 35,
    images: [{ url: "https://picsum.photos/id/1015/600/600", public_id: "backpack1" }]
  },
  {
    name: "Quechua 3-Person Pop-Up Camping Tent",
    price: 5999,
    discountPrice: 3999,
    description: "Easy setup waterproof tent perfect for family camping adventures.",
    category: "Tent",
    stock: 18,
    images: [{ url: "https://picsum.photos/id/133/600/600", public_id: "tent1" }]
  },
  {
    name: "The North Face Insulated Winter Jacket",
    price: 8999,
    discountPrice: 6499,
    description: "Premium warm and waterproof jacket for high altitude trekking.",
    category: "Jacket",
    stock: 22,
    images: [{ url: "https://picsum.photos/id/1027/600/600", public_id: "jacket1" }]
  },
  {
    name: "Merrell Moab 3 Waterproof Trekking Shoes",
    price: 5999,
    discountPrice: 4299,
    description: "Best selling waterproof trekking shoes with excellent grip.",
    category: "Shoes",
    stock: 40,
    images: [{ url: "https://picsum.photos/id/106/600/600", public_id: "shoes1" }]
  },

  // Fitness Trackers (Expanded)
  {
    name: "Fitbit Charge 6 Fitness Tracker",
    price: 6499,
    discountPrice: 4499,
    description: "Advanced fitness tracker with built-in GPS, heart rate, stress tracking and sleep analysis.",
    category: "Fitness Tracker",
    stock: 32,
    images: [{ url: "https://picsum.photos/id/201/600/600", public_id: "fitbit1" }]
  },
  {
    name: "Xiaomi Smart Band 9 Pro",
    price: 3999,
    discountPrice: 2799,
    description: "AMOLED display fitness band with 16-day battery and advanced health monitoring.",
    category: "Fitness Tracker",
    stock: 45,
    images: [{ url: "https://picsum.photos/id/180/600/600", public_id: "miband1" }]
  },
  {
    name: "Huawei Band 9 Fitness Tracker",
    price: 4499,
    discountPrice: 3199,
    description: "Lightweight fitness tracker with SpO2, heart rate and 14 workout modes.",
    category: "Fitness Tracker",
    stock: 38,
    images: [{ url: "https://picsum.photos/id/251/600/600", public_id: "huawei1" }]
  },
  {
    name: "Garmin Vivosmart 5 Fitness Tracker",
    price: 7499,
    discountPrice: 5499,
    description: "Premium fitness tracker with stress tracking, VO2 max and body battery.",
    category: "Fitness Tracker",
    stock: 20,
    images: [{ url: "https://picsum.photos/id/301/600/600", public_id: "garmin1" }]
  },

  // Smart Home Devices (New Category)
  {
    name: "Philips Hue Smart LED Bulb",
    price: 2499,
    discountPrice: 1699,
    description: "Voice controlled smart bulb with millions of colors and app control.",
    category: "Smart Home",
    stock: 60,
    images: [{ url: "https://picsum.photos/id/1060/600/600", public_id: "bulb1" }]
  },
  {
    name: "Amazon Echo Dot (5th Gen) Smart Speaker",
    price: 5499,
    discountPrice: 3999,
    description: "Compact smart speaker with Alexa built-in and improved sound quality.",
    category: "Smart Home",
    stock: 28,
    images: [{ url: "https://picsum.photos/id/107/600/600", public_id: "echodot1" }]
  },
  {
    name: "TP-Link Tapo Smart WiFi Plug",
    price: 1899,
    discountPrice: 1299,
    description: "Smart plug for remote control and scheduling of home appliances.",
    category: "Smart Home",
    stock: 55,
    images: [{ url: "https://picsum.photos/id/201/600/600", public_id: "smartplug1" }]
  },
  {
    name: "Portable Bluetooth Speaker Waterproof",
    price: 3299,
    discountPrice: 2299,
    description: "Rugged waterproof Bluetooth speaker with 12-hour playtime.",
    category: "Smart Home",
    stock: 42,
    images: [{ url: "https://picsum.photos/id/133/600/600", public_id: "speaker1" }]
  }
];

const seedDatabase = async () => {
  try {
    await mongoose.connect(process.env.MONGO_URI);
    await Product.deleteMany({}); 
    await Product.insertMany(demoProducts);
    
    console.log('✅ 12 High-Quality Demo Products Added Successfully!');
    console.log('Categories: Backpack, Tent, Jacket, Shoes, Fitness Tracker, Smart Home');
    process.exit(0);
  } catch (error) {
    console.error('Seed Error:', error);
    process.exit(1);
  }
};

seedDatabase();