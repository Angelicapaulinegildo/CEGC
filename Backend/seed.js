import mongoose from 'mongoose';
import dotenv from 'dotenv';
import User from './models/User.js';
import { connectDB } from './config/db.js';

dotenv.config();
connectDB();

const importData = async () => {
  try {
    // Burahin muna ang existing admin kung meron man
    await User.deleteMany({ role: 'admin' }); 

    // Gumawa ng bagong Admin
    await User.create({
      name: 'Admin User',
      email: 'admin@cegc.com',
      password: 'admin123',
      role: 'admin',
    });

    console.log('✅ Admin User Created!');
    console.log('Email: admin@cegc.com');
    console.log('Password: admin123');
    process.exit();
  } catch (error) {
    console.error(`❌ Error: ${error.message}`);
    process.exit(1);
  }
};

importData();