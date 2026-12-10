import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import api from '../api/axios';
import useCartStore from '../store/cartStore';
import useAuthStore from '../store/authStore';

const Home = () => {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState('');

  const addToCart = useCartStore((state) => state.addToCart);
  const { user } = useAuthStore();

  useEffect(() => {
    const fetchProducts = async () => {
      try {
        const { data } = await api.get('/products');
        setProducts(data || []);
      } catch (error) {
        console.error('Error fetching products:', error);
      } finally {
        setLoading(false);
      }
    };
    fetchProducts();
  }, []);

  const filteredProducts = products.filter(product => 
    product.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    product.category?.name.toLowerCase().includes(searchTerm.toLowerCase())
  );

  if (loading) return <div className="text-center mt-10 text-xl font-semibold">Loading products...</div>;

  return (
    <div className="bg-gray-50 min-h-screen pb-10">
      
      <div className="bg-blue-900 text-white py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-left">
          <h1 className="text-4xl font-bold mb-4">Welcome to CEGC Shop</h1>
          <p className="text-lg text-blue-200">Discover the best products at the best prices.</p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-10">
        <div className="flex flex-col md:flex-row justify-between items-center mb-6 gap-4">
          <h2 className="text-2xl font-bold text-gray-800">Latest Products</h2>
          
          <input 
            type="text" 
            placeholder="Search products or categories..." 
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full md:w-1/3 px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 shadow-sm"
          />
        </div>
        
        {filteredProducts.length === 0 ? (
          <p className="text-gray-500 text-center mt-10">No products found matching your search.</p>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
            {filteredProducts.map((product) => (
              <div key={product._id} className="bg-white rounded-lg shadow-md overflow-hidden hover:shadow-xl transition-shadow duration-300 flex flex-col">
                
                <div className="w-full aspect-square bg-gray-100 flex items-center justify-center overflow-hidden">
                  {product.image ? (
                    <img 
                      src={product.image.startsWith('/uploads') ? `http://localhost:5000${product.image}` : product.image} 
                      alt={product.name} 
                      className="w-full h-full object-cover object-center transition-transform duration-300 hover:scale-105" 
                    />
                  ) : (
                    <span className="text-gray-400 font-bold text-xl">No Image</span>
                  )}
                </div>

                <div className="p-4 flex flex-col flex-grow">
                  <span className="text-xs font-semibold text-blue-600 uppercase tracking-wide">{product.category?.name || 'Uncategorized'}</span>
                  <h3 className="text-lg font-bold text-gray-900 mt-1 truncate">{product.name}</h3>
                  <p className="text-gray-500 text-sm mt-2 flex-grow line-clamp-2">{product.description}</p>
                  
                  <div className="mt-4 flex items-center justify-between">
                    <span className="text-xl font-bold text-gray-900">₱{product.price.toLocaleString()}</span>
                    <span className={`text-sm ${product.stock > 0 ? 'text-green-600' : 'text-red-600'}`}>
                      {product.stock > 0 ? `${product.stock} in stock` : 'Out of stock'}
                    </span>
                  </div>

                  {/* 👇 ANG LOGIC PARA SA ADMIN VS CUSTOMER 👇 */}
                  {user && user.role === 'admin' ? (
                    <div className="mt-4 w-full py-2 rounded-md font-semibold text-center bg-yellow-100 text-yellow-700 border border-yellow-300">
                      Admin View
                    </div>
                  ) : (
                    <button 
                      onClick={() => addToCart(product._id)}
                      disabled={product.stock === 0}
                      className={`mt-4 w-full py-2 rounded-md font-semibold text-white transition duration-200 ${
                        product.stock > 0 ? 'bg-blue-600 hover:bg-blue-700' : 'bg-gray-400 cursor-not-allowed'
                      }`}
                    >
                      {product.stock > 0 ? 'Add to Cart' : 'Out of Stock'}
                    </button>
                  )}

                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default Home;