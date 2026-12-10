import mongoose from 'mongoose';

const orderSchema = new mongoose.Schema({
  user: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  items: [
    {
      product: { type: mongoose.Schema.Types.ObjectId, ref: 'Product', required: true },
      name: { type: String, required: true },
      price: { type: Number, required: true },
      quantity: { type: Number, required: true },
    }
  ],
  shippingAddress: {
    fullName: { type: String, required: true },
    phone: { type: String, required: true },
    street: { type: String, required: true },
    city: { type: String, required: true },
    province: { type: String, required: true },
    postalCode: { type: String, required: true },
  },
  paymentMethod: { type: String, required: true },
  itemsTotal: { type: Number, required: true },
  shippingFee: { type: Number, required: true, default: 0 },
  totalAmount: { type: Number, required: true },
  status: { type: String, default: 'Pending' } // Pending, Shipped, Delivered, Cancelled
}, { timestamps: true });

export default mongoose.model('Order', orderSchema);