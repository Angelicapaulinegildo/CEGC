import mongoose from 'mongoose';
import dotenv from 'dotenv';
import Product from './models/Product.js';
import Category from './models/Category.js';
import { connectDB } from './config/db.js';

dotenv.config();
connectDB();

const importProducts = async () => {
  try {
    // 1. Burahin ang lumang products at categories (para malinis)
    await Product.deleteMany();
    await Category.deleteMany();

    console.log('🧹 Old data cleared...');

    // 2. Gumawa ng mga Categories
    const categories = await Category.insertMany([
      { name: 'Clothing', description: 'Shirts, Pants, and Dresses' },
      { name: 'Electronics', description: 'Gadgets and Devices' },
      { name: 'Accessories', description: 'Bags, Watches, and more' },
      { name: 'Footwear', description: 'Shoes and Sneakers' }
    ]);

    const clothingId = categories[0]._id;
    const electronicsId = categories[1]._id;
    const accessoriesId = categories[2]._id;
    const footwearId = categories[3]._id;

    // 3. Gumawa ng maraming Products na may totoong Images (Unsplash URLs)
    const products = [
      {
        name: 'Classic White T-Shirt',
        description: '100% cotton, breathable, perfect for everyday wear.',
        price: 250,
        stock: 50,
        category: clothingId,
        image: 'https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=500&q=80'
      },
      {
        name: 'Wireless Bluetooth Headphones',
        description: 'Noise-cancelling over-ear headphones with 20-hour battery life.',
        price: 1500,
        stock: 20,
        category: electronicsId,
        image: 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=500&q=80'
      },
      {
        name: 'Leather Crossbody Bag',
        description: 'Elegant and durable genuine leather bag for daily use.',
        price: 850,
        stock: 15,
        category: accessoriesId,
        image: 'https://images.unsplash.com/photo-1548036328-c9fa89d128fa?w=500&q=80'
      },
      {
        name: 'Running Sneakers',
        description: 'Lightweight and comfortable sneakers for your daily runs.',
        price: 1200,
        stock: 35,
        category: footwearId,
        image: 'https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=500&q=80'
      },
      {
        name: 'Smart Watch Series 5',
        description: 'Track your fitness, heart rate, and notifications on the go.',
        price: 2500,
        stock: 10,
        category: electronicsId,
        image: 'https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=500&q=80'
      },
      {
        name: 'Denim Jacket',
        description: 'Classic vintage blue denim jacket for a stylish look.',
        price: 950,
        stock: 25,
        category: clothingId,
        image: 'https://images.unsplash.com/photo-1576871337622-98d48d1cf531?w=500&q=80'
      },
      {
        name: 'Minimalist Wrist Watch',
        description: 'Water-resistant analog watch with a premium leather strap.',
        price: 1800,
        stock: 12,
        category: accessoriesId,
        image: 'https://images.unsplash.com/photo-1524805444758-089113d48a6d?w=500&q=80'
      },
      {
        name: 'Gaming Mouse',
        description: 'RGB backlit, high-precision sensor for competitive gaming.',
        price: 750,
        stock: 40,
        category: electronicsId,
        image: 'https://images.unsplash.com/photo-1527864550417-7fd91fc51a46?w=500&q=80'
      }
    ];

    // 4. I-save lahat sa database
    await Product.insertMany(products);

    console.log('✅ Products and Categories successfully added!');
    process.exit();
  } catch (error) {
    console.error(`❌ Error: ${error.message}`);
    process.exit(1);
  }
};

importProducts();