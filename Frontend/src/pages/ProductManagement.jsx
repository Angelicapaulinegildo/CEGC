import { useState, useEffect } from 'react';
import api from '../api/axios';
import useAuthStore from '../store/authStore';

const ProductManagement = () => {
  const { token } = useAuthStore();
  
  // Category States
  const [catName, setCatName] = useState('');
  const [catDesc, setCatDesc] = useState('');
  
  // Product States
  const [name, setName] = useState('');
  const [price, setPrice] = useState('');
  const [description, setDescription] = useState('');
  const [stock, setStock] = useState('');
  const [category, setCategory] = useState('');
  const [image, setImage] = useState(null);
  
  // Data States
  const [categories, setCategories] = useState([]);
  const [products, setProducts] = useState([]);
  const [message, setMessage] = useState('');

  const fetchData = async () => {
    try {
      const catRes = await api.get('/products/categories');
      setCategories(catRes.data || []);
      const prodRes = await api.get('/products');
      setProducts(prodRes.data || []);
    } catch (error) {
      console.error(error);
    }
  };

  useEffect(() => {
    fetchData();
  }, []);

  const submitCategory = async (e) => {
    e.preventDefault();
    try {
      await api.post('/products/categories', 
        { name: catName, description: catDesc }, 
        { headers: { Authorization: `Bearer ${token}` } }
      );
      setMessage('Category added successfully!');
      setCatName(''); setCatDesc('');
      fetchData();
    } catch (error) {
      setMessage(error.response?.data?.message || 'Error adding category');
    }
  };

  const submitProduct = async (e) => {
    e.preventDefault();
    try {
      const formData = new FormData();
      formData.append('name', name);
      formData.append('price', price);
      formData.append('description', description);
      formData.append('stock', stock);
      formData.append('category', category);
      if (image) formData.append('image', image);

      await api.post('/products', formData, { 
        headers: { 
          'Content-Type': 'multipart/form-data',
          Authorization: `Bearer ${token}` 
        } 
      });
      
      setMessage('Product added successfully!');
      setName(''); setPrice(''); setDescription(''); setStock(''); setCategory(''); setImage(null);
      fetchData();
    } catch (error) {
      setMessage(error.response?.data?.message || 'Error adding product');
    }
  };

  return (
    <div className="p-8 max-w-7xl mx-auto">
      <h1 className="text-3xl font-bold text-blue-800 mb-6">Product Management</h1>
      
      {message && <div className={`p-3 rounded mb-4 font-semibold ${message.includes('Error') ? 'bg-red-100 text-red-700' : 'bg-green-100 text-green-700'}`}>{message}</div>}

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-10">
        
        {/* FORM 1: ADD CATEGORY */}
        <div className="bg-white p-6 rounded-lg shadow-md border border-gray-200">
          <h2 className="text-xl font-semibold mb-4 text-gray-800">Add New Category</h2>
          <form onSubmit={submitCategory} className="space-y-4">
            <input type="text" placeholder="Category Name" value={catName} onChange={(e) => setCatName(e.target.value)} required className="w-full px-3 py-2 border rounded-md" />
            <input type="text" placeholder="Short Description (Optional)" value={catDesc} onChange={(e) => setCatDesc(e.target.value)} className="w-full px-3 py-2 border rounded-md" />
            <button type="submit" className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700 w-full font-semibold">Add Category</button>
          </form>
        </div>

        {/* FORM 2: ADD PRODUCT */}
        <div className="bg-white p-6 rounded-lg shadow-md border border-gray-200">
          <h2 className="text-xl font-semibold mb-4 text-gray-800">Add New Product</h2>
          <form onSubmit={submitProduct} className="space-y-3">
            <div className="bg-gray-50 p-3 rounded-md border border-dashed border-gray-300">
              <label className="block text-sm font-semibold text-gray-600 mb-2">Upload Product Image</label>
              <input type="file" accept="image/*" onChange={(e) => setImage(e.target.files[0])} className="w-full text-sm text-gray-500 file:mr-4 file:py-2 file:px-4 file:rounded-md file:border-0 file:text-sm file:font-semibold file:bg-blue-50 file:text-blue-700 hover:file:bg-blue-100" />
            </div>
            <input type="text" placeholder="Product Name" value={name} onChange={(e) => setName(e.target.value)} required className="w-full px-3 py-2 border rounded-md" />
            <div className="flex gap-2">
              <input type="number" placeholder="Price (₱)" value={price} onChange={(e) => setPrice(e.target.value)} required className="w-1/2 px-3 py-2 border rounded-md" />
              <input type="number" placeholder="Stock Quantity" value={stock} onChange={(e) => setStock(e.target.value)} required className="w-1/2 px-3 py-2 border rounded-md" />
            </div>
            <textarea placeholder="Product Description" value={description} onChange={(e) => setDescription(e.target.value)} required className="w-full px-3 py-2 border rounded-md" rows="2"></textarea>
            <select value={category} onChange={(e) => setCategory(e.target.value)} required className="w-full px-3 py-2 border rounded-md bg-white">
              <option value="">Select a Category</option>
              {categories.map((c) => (
                <option key={c._id} value={c._id}>{c.name}</option>
              ))}
            </select>
            <button type="submit" className="bg-green-600 text-white px-4 py-2 rounded hover:bg-green-700 w-full font-semibold">Add Product</button>
          </form>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* CATEGORIES LIST */}
        <div className="bg-white p-6 rounded-lg shadow-md border border-gray-200 lg:col-span-1 h-fit">
          <h2 className="text-lg font-bold mb-4 text-gray-700 border-b pb-2">Existing Categories</h2>
          {categories.length === 0 ? <p className="text-gray-400 text-sm">No categories added yet.</p> : (
            <ul className="space-y-2">
              {categories.map(c => <li key={c._id} className="bg-blue-50 text-blue-800 px-3 py-2 rounded-md font-medium">{c.name}</li>)}
            </ul>
          )}
        </div>

        {/* PRODUCTS LIST */}
        <div className="bg-white p-6 rounded-lg shadow-md border border-gray-200 lg:col-span-2">
          <h2 className="text-lg font-bold mb-4 text-gray-700 border-b pb-2">Existing Products</h2>
          {products.length === 0 ? <p className="text-gray-400 text-sm">No products added yet.</p> : (
            <div className="overflow-x-auto max-h-96 overflow-y-auto">
              <table className="w-full text-left border-collapse">
                <thead className="bg-gray-100 sticky top-0">
                  <tr>
                    <th className="p-2 border-b">Image</th>
                    <th className="p-2 border-b">Name</th>
                    <th className="p-2 border-b">Price</th>
                    <th className="p-2 border-b">Stock</th>
                  </tr>
                </thead>
                <tbody>
                  {products.map(p => (
                    <tr key={p._id} className="hover:bg-gray-50">
                      <td className="p-2 border-b">
                        <img src={p.image.startsWith('/uploads') ? `http://localhost:5000${p.image}` : p.image} alt={p.name} className="w-12 h-12 object-cover rounded" />
                      </td>
                      <td className="p-2 border-b font-medium">{p.name}</td>
                      <td className="p-2 border-b">₱{p.price}</td>
                      <td className="p-2 border-b">{p.stock}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default ProductManagement;