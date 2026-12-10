import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import api from '../api/axios';
import useAuthStore from '../store/authStore';
import useCartStore from '../store/cartStore';

const Checkout = () => {
  const navigate = useNavigate();
  const { user, token } = useAuthStore();
  const { cart, fetchCart } = useCartStore();

  const [fullName, setFullName] = useState(user?.name || '');
  const [phone, setPhone] = useState('');
  const [street, setStreet] = useState('');
  const [city, setCity] = useState('');
  const [province, setProvince] = useState('');
  const [postalCode, setPostalCode] = useState('');
  const [paymentMethod, setPaymentMethod] = useState('COD');
  
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const [showModal, setShowModal] = useState(false);

  useEffect(() => {
    if (!user) navigate('/login');
    fetchCart();
  }, [user, navigate, fetchCart]);

  if (!cart || !cart.items || cart.items.length === 0) {
    return (
      <div className="text-center mt-20">
        <h1 className="text-2xl font-bold mb-4">Your cart is empty.</h1>
        <button onClick={() => navigate('/')} className="bg-blue-600 text-white px-6 py-2 rounded">Go Back to Shop</button>
      </div>
    );
  }

  const itemsTotal = cart.items.reduce((acc, item) => acc + (item.product?.price || 0) * item.quantity, 0);
  const shippingFee = 0;
  const totalAmount = itemsTotal + shippingFee;

  const openConfirmModal = (e) => {
    e.preventDefault();
    setShowModal(true);
  };

  const confirmOrderHandler = async () => {
    setLoading(true);
    setError('');
    
    try {
      const orderData = {
        items: cart.items
          .filter(item => item.product) 
          .map(item => ({
            product: item.product._id,
            name: item.product.name,
            price: item.product.price,
            quantity: item.quantity
          })),
        shippingAddress: { fullName, phone, street, city, province, postalCode },
        paymentMethod,
        itemsTotal,
        shippingFee,
        totalAmount
      };

      await api.post('/orders', orderData, {
        headers: { Authorization: `Bearer ${token}` }
      });

      await fetchCart(); 
      navigate('/myorders');
    } catch (err) {
      console.error(err);
      setError(err.response?.data?.message || 'Error placing order.');
      setShowModal(false);
      setLoading(false);
    }
  };

  return (
    <div className="max-w-4xl mx-auto p-6 mt-10 relative">
      <h1 className="text-3xl font-bold mb-6">Checkout</h1>
      
      {error && <div className="bg-red-100 text-red-700 p-3 rounded mb-4 font-bold">{error}</div>}

      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        <div className="md:col-span-2 bg-white p-6 rounded shadow border border-gray-100">
          <h2 className="text-xl font-semibold mb-4">Shipping Address</h2>
          
          <form onSubmit={openConfirmModal} className="space-y-4">
            <input type="text" placeholder="Full Name" value={fullName} onChange={(e) => setFullName(e.target.value)} required className="w-full px-3 py-2 border rounded" />
            
            <input 
              type="tel" 
              placeholder="Phone Number (11 digits)" 
              value={phone} 
              onChange={(e) => setPhone(e.target.value.replace(/\D/g, '').slice(0, 11))} 
              required 
              className="w-full px-3 py-2 border rounded" 
            />

            <input type="text" placeholder="Street Address" value={street} onChange={(e) => setStreet(e.target.value)} required className="w-full px-3 py-2 border rounded" />
            
            <div className="flex gap-4">
              <input type="text" placeholder="City" value={city} onChange={(e) => setCity(e.target.value)} required className="w-1/2 px-3 py-2 border rounded" />
              <input type="text" placeholder="Province" value={province} onChange={(e) => setProvince(e.target.value)} required className="w-1/2 px-3 py-2 border rounded" />
            </div>

            <input 
              type="text" 
              placeholder="Postal Code (Max 5 digits)" 
              value={postalCode} 
              onChange={(e) => setPostalCode(e.target.value.replace(/\D/g, '').slice(0, 5))} 
              required 
              className="w-full px-3 py-2 border rounded" 
            />

            <h2 className="text-xl font-semibold mt-6 mb-2">Payment Method</h2>
            <div className="flex gap-4">
              <label className="flex items-center gap-2 cursor-pointer">
                <input type="radio" value="COD" checked={paymentMethod === 'COD'} onChange={(e) => setPaymentMethod(e.target.value)} className="w-4 h-4" /> Cash on Delivery
              </label>
              <label className="flex items-center gap-2 cursor-pointer">
                <input type="radio" value="GCash" checked={paymentMethod === 'GCash'} onChange={(e) => setPaymentMethod(e.target.value)} className="w-4 h-4" /> GCash
              </label>
            </div>

            <button type="submit" className="mt-6 w-full bg-green-500 text-white py-3 rounded-md font-bold hover:bg-green-600 transition">
              Proceed to Payment
            </button>
          </form>
        </div>

        <div className="bg-white p-6 rounded shadow border border-gray-100 h-fit">
          <h2 className="text-xl font-semibold mb-4">Order Summary</h2>
          <div className="space-y-2 border-b pb-4 mb-4">
            {cart.items.map(item => (
              <div key={item.product?._id || Math.random()} className="flex justify-between text-sm">
                <span>{item.product?.name || 'Item Unavailable'} x{item.quantity}</span>
                <span>₱{((item.product?.price || 0) * item.quantity).toLocaleString()}</span>
              </div>
            ))}
          </div>
          <div className="flex justify-between text-sm mb-2"><span>Items Total:</span><span>₱{itemsTotal.toLocaleString()}</span></div>
          <div className="flex justify-between text-sm mb-4"><span>Shipping:</span><span>Free</span></div>
          <div className="flex justify-between font-bold text-lg border-t pt-2">
            <span>Total:</span><span className="text-blue-700">₱{totalAmount.toLocaleString()}</span>
          </div>
        </div>
      </div>

      {/* POPUP MODAL - GAMIT ANG INLINE CSS */}
      {showModal && (
        <div 
          className="fixed inset-0 flex items-center justify-center z-50 px-4" 
          style={{ backgroundColor: 'rgba(0, 0, 0, 0.5)' }}
        >
          <div className="bg-white rounded-xl shadow-2xl p-6 w-full max-w-md">
            <h2 className="text-2xl font-bold text-gray-800 mb-2">Confirm Order</h2>
            <p className="text-gray-500 text-sm mb-6">Please review your order details before placing it.</p>
            
            <div className="space-y-3 mb-6">
              <div className="flex justify-between text-gray-600">
                <span>Items</span>
                <span className="font-medium text-gray-900">{cart.items.reduce((acc, item) => acc + item.quantity, 0)}</span>
              </div>
              <div className="flex justify-between text-gray-600">
                <span>Shipping</span>
                <span className="font-medium text-gray-900">Free</span>
              </div>
              <div className="border-t border-dashed border-gray-300 my-2 pt-3 flex justify-between items-center">
                <span className="font-bold text-lg text-gray-800">Total</span>
                <span className="font-bold text-xl text-gray-900">₱{totalAmount.toLocaleString()}</span>
              </div>
            </div>

            <div className="flex gap-4">
              <button onClick={() => setShowModal(false)} className="w-1/2 py-3 rounded-lg font-bold text-green-700 bg-green-50 hover:bg-green-100 transition">Cancel</button>
              <button onClick={confirmOrderHandler} disabled={loading} className="w-1/2 py-3 rounded-lg font-bold text-white bg-green-500 hover:bg-green-600 transition">
                {loading ? 'Processing...' : 'Place Order'}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default Checkout;