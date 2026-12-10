import Product from '../models/Product.js';
import Category from '../models/Category.js';

// Kunin lahat ng products
export const getProducts = async (req, res) => {
  try {
    const products = await Product.find({}).populate('category', 'name');
    res.json(products);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Gumawa ng product (Admin only)
export const createProduct = async (req, res) => {
  try {
    const { name, price, description, stock, category } = req.body;
    
    // Kukunin natin ang image galing sa req.file (galing sa Multer)
    // Kung walang in-upload, maglalagay tayo ng default placeholder image
    const imagePath = req.file ? `/uploads/${req.file.filename}` : 'https://via.placeholder.com/150';

    const product = new Product({ 
      name, 
      price, 
      description, 
      stock, 
      category, 
      image: imagePath // Isasama na natin ang image sa save
    });
    
    const createdProduct = await product.save();
    res.status(201).json(createdProduct);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
};

// Kunin lahat ng categories
export const getCategories = async (req, res) => {
  try {
    const categories = await Category.find({});
    res.json(categories);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Gumawa ng category (Admin only)
export const createCategory = async (req, res) => {
  try {
    const { name, description } = req.body;
    const category = new Category({ name, description });
    const createdCategory = await category.save();
    res.status(201).json(createdCategory);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
};