import { useEffect } from 'react';
import { Link } from 'react-router-dom';
import useCartStore from '../store/cartStore';

const Cart = () => {
  const { cart, fetchCart, loading, updateQuantity, removeFromCart } = useCartStore();

  useEffect(() => {
    fetchCart();
  }, [fetchCart]);

  if (loading) return <div className="text-center mt-10 text-xl font-semibold">Loading cart...</div>;

  // 👇 ITO YUNG FIX: Sineseparate natin yung mga existing products lang
  const validItems = cart?.items?.filter(item => item.product) || [];

  if (validItems.length === 0) {
    return (
      <div className="text-center bg-white p-10 rounded shadow max-w-lg mx-auto mt-20">
        <p className="text-gray-500 mb-4 text-lg">Your cart is empty.</p>
        <Link to="/" className="bg-blue-600 text-white px-6 py-2 rounded font-bold hover:bg-blue-700">Go Shopping</Link>
      </div>
    );
  }

  // Kinukuwa natin yung total base sa mga valid items lang
  const totalPrice = validItems.reduce((acc, item) => acc + (item.product?.price || 0) * item.quantity, 0);

  return (
    <div className="max-w-4xl mx-auto p-6 mt-10">
      <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6 mb-6">
        <h1 className="text-2xl font-bold mb-6">Shopping Cart</h1>
        
        {/* 👇 GINAGAMIT NA NATIN YUNG validItems IMBES NA cart.items 👇 */}
        {validItems.map((item) => (
          <div key={item.product._id} className="flex flex-col md:flex-row justify-between items-center border-b border-gray-100 py-4 gap-4">
            
            <div className="flex-grow">
              <h3 className="font-bold text-lg text-gray-800">{item.product.name}</h3>
              <p className="text-sm text-gray-500">₱{item.product.price.toLocaleString()} each</p>
              
              <div className="flex items-center gap-2 mt-3">
                <button onClick={() => updateQuantity(item.product._id, item.quantity - 1)} className="w-8 h-8 bg-gray-100 rounded flex items-center justify-center font-bold hover:bg-gray-200">-</button>
                <span className="font-semibold w-6 text-center">{item.quantity}</span>
                <button onClick={() => updateQuantity(item.product._id, item.quantity + 1)} className="w-8 h-8 bg-gray-100 rounded flex items-center justify-center font-bold hover:bg-gray-200">+</button>
                
                <button onClick={() => removeFromCart(item.product._id)} className="ml-4 text-red-500 text-sm font-semibold hover:underline">Remove</button>
              </div>
            </div>

            <div className="font-bold text-xl text-gray-800">
              ₱{(item.product.price * item.quantity).toLocaleString()}
            </div>
          </div>
        ))}
      </div>

      <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6 flex justify-between items-center">
        <h2 className="text-xl font-bold text-gray-700">Total <span className="text-2xl text-gray-900 ml-2">₱{totalPrice.toLocaleString()}</span></h2>
        <Link to="/checkout" className="bg-green-500 text-white px-8 py-3 rounded-md font-bold hover:bg-green-600 transition">
          Proceed to Checkout
        </Link>
      </div>
    </div>
  );
};

export default Cart;