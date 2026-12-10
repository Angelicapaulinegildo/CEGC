import express from 'express';
import { getProducts, createProduct, getCategories, createCategory } from '../controllers/productController.js';
import { protect, admin } from '../middleware/authMiddleware.js';
import multer from 'multer'; // <-- Dito natin ini-import si multer

// <-- SETUP NATIN SI MULTER DITO -->
const storage = multer.diskStorage({
  destination(req, file, cb) {
    cb(null, 'uploads/');
  },
  filename(req, file, cb) {
    cb(null, Date.now() + '-' + file.originalname.replace(/\s+/g, '-'));
  }
});
const upload = multer({ storage });
// <-- WAKAS NG MULTER SETUP -->

const router = express.Router();

router.route('/')
  .get(getProducts)
  .post(protect, admin, upload.single('image'), createProduct); 

router.route('/categories')
  .get(getCategories)
  .post(protect, admin, createCategory);

export default router;