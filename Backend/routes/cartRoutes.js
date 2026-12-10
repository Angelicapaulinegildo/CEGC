import express from 'express';
import { getCart, addToCart, updateCartQuantity, removeFromCart } from '../controllers/cartController.js';
import { protect } from '../middleware/authMiddleware.js';

const router = express.Router();

router.route('/')
  .get(protect, getCart)
  .post(protect, addToCart);

router.route('/update')
  .put(protect, updateCartQuantity);

router.route('/:productId')
  .delete(protect, removeFromCart);

export default router;