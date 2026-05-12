const Product = require('../models/Product');
const cloudinary = require('cloudinary').v2;

// Cloudinary Config with Logging
console.log("Cloudinary Config Loaded:");
console.log("Cloud Name:", process.env.CLOUDINARY_CLOUD_NAME);
console.log("API Key:", process.env.CLOUDINARY_API_KEY ? "Loaded" : "Missing");
console.log("API Secret Length:", process.env.CLOUDINARY_API_SECRET ? process.env.CLOUDINARY_API_SECRET.length : 0);

cloudinary.config({
  cloud_name: process.env.CLOUDINARY_CLOUD_NAME,
  api_key: process.env.CLOUDINARY_API_KEY,
  api_secret: process.env.CLOUDINARY_API_SECRET,
});

// Get All Products
exports.getAllProducts = async (req, res) => {
  try {
    const products = await Product.find().sort({ createdAt: -1 });
    res.json(products);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Get Product by ID
exports.getProductById = async (req, res) => {
  try {
    const product = await Product.findById(req.params.id);
    if (!product) return res.status(404).json({ message: "Product not found" });
    res.json(product);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Create Product
exports.createProduct = async (req, res) => {
  try {
    const { name, price, discountPrice, description, category, stock } = req.body;

    let images = [];
    if (req.file) {
      const result = await cloudinary.uploader.upload(req.file.path, {
        folder: "gearnest/products"
      });
      images.push({ url: result.secure_url, public_id: result.public_id });
    }

    const product = await Product.create({
      name, price, discountPrice, description, category, stock, images
    });

    res.status(201).json(product);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: error.message });
  }
};

// Update Product - Improved
exports.updateProduct = async (req, res) => {
  try {
    let product = await Product.findById(req.params.id);
    if (!product) return res.status(404).json({ message: "Product not found" });

    const updateData = { ...req.body };

    if (req.file) {
      if (product.images && product.images.length > 0 && product.images[0].public_id) {
        try {
          await cloudinary.uploader.destroy(product.images[0].public_id);
        } catch (err) {
          console.log("Old image delete skipped");
        }
      }

      const result = await cloudinary.uploader.upload(req.file.path, {
        folder: "gearnest/products"
      });

      updateData.images = [{ url: result.secure_url, public_id: result.public_id }];
    }

    const updatedProduct = await Product.findByIdAndUpdate(
      req.params.id,
      updateData,
      { new: true }
    );

    res.json({ message: "Product updated successfully", product: updatedProduct });
  } catch (error) {
    console.error("Update Error:", error);
    res.status(500).json({ message: error.message });
  }
};

// Delete Product
exports.deleteProduct = async (req, res) => {
  try {
    const product = await Product.findById(req.params.id);
    if (product?.images?.[0]?.public_id) {
      await cloudinary.uploader.destroy(product.images[0].public_id);
    }
    await Product.findByIdAndDelete(req.params.id);
    res.json({ message: "Product deleted successfully" });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};