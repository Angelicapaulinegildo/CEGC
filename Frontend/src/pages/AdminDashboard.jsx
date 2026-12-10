import { useState, useEffect } from 'react';
import api from '../api/axios';
import useAuthStore from '../store/authStore';

const AdminDashboard = () => {
  const { token } = useAuthStore();
  
  const [orders, setOrders] = useState([]);
  const [message, setMessage] = useState('');

  const fetchData = async () => {
    try {
      const orderRes = await api.get('/orders', {
        headers: { Authorization: `Bearer ${token}` }
      });
      setOrders(orderRes.data || []);
    } catch (error) {
      console.error(error);
    }
  };

  useEffect(() => {
    fetchData();
  }, [token]);

  const updateStatus = async (orderId, newStatus) => {
    try {
      await api.put(`/orders/${orderId}/status`, { status: newStatus }, {
        headers: { Authorization: `Bearer ${token}` }
      });
      setMessage(`Order status updated to ${newStatus}`);
      fetchData(); 
    } catch (error) {
      setMessage(error.response?.data?.message || 'Error updating status');
    }
  };

  const safeOrders = Array.isArray(orders) ? orders : [];
  const totalSales = safeOrders.reduce((acc, order) => {
    return order.status !== 'Cancelled' ? acc + order.totalAmount : acc;
  }, 0);

  return (
    <div className="p-8 max-w-7xl mx-auto">
      <h1 className="text-3xl font-bold text-blue-800 mb-6">Dashboard Reports</h1>
      
      {message && <div className={`p-3 rounded mb-4 font-semibold ${message.includes('Error') ? 'bg-red-100 text-red-700' : 'bg-green-100 text-green-700'}`}>{message}</div>}

      {/* SUMMARY BOXES */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
        <div className="bg-blue-600 text-white p-6 rounded-lg shadow-md">
          <h3 className="text-sm font-semibold uppercase tracking-wider mb-2">Total Sales</h3>
          <p className="text-3xl font-bold">₱{totalSales.toLocaleString()}</p>
        </div>
        <div className="bg-green-600 text-white p-6 rounded-lg shadow-md">
          <h3 className="text-sm font-semibold uppercase tracking-wider mb-2">Total Orders</h3>
          <p className="text-3xl font-bold">{safeOrders.length}</p>
        </div>
        <div className="bg-purple-600 text-white p-6 rounded-lg shadow-md">
          <h3 className="text-sm font-semibold uppercase tracking-wider mb-2">System Status</h3>
          <p className="text-xl font-bold mt-1">Active & Online</p>
        </div>
      </div>

      {/* ORDER MANAGEMENT */}
      <div className="bg-white p-6 rounded-lg shadow-md border border-gray-200 mt-8">
        <h2 className="text-xl font-bold mb-4 text-gray-700 border-b pb-2">Recent Customer Orders</h2>
        {safeOrders.length === 0 ? (
          <p className="text-gray-400 text-sm">No orders placed yet.</p>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="bg-gray-100">
                  <th className="p-3 border-b">Order ID</th>
                  <th className="p-3 border-b">Customer</th>
                  <th className="p-3 border-b">Total Amount</th>
                  <th className="p-3 border-b">Date</th>
                  <th className="p-3 border-b">Status</th>
                  <th className="p-3 border-b">Action</th>
                </tr>
              </thead>
              <tbody>
                {safeOrders.map(order => (
                  <tr key={order._id} className="hover:bg-gray-50 text-sm">
                    <td className="p-3 border-b font-mono text-xs">{order._id.slice(-6).toUpperCase()}</td>
                    <td className="p-3 border-b font-medium">{order.user?.name || 'Unknown'}</td>
                    <td className="p-3 border-b font-bold text-blue-700">₱{order.totalAmount.toLocaleString()}</td>
                    <td className="p-3 border-b">{new Date(order.createdAt).toLocaleDateString()}</td>
                    <td className="p-3 border-b">
                      <span className={`px-2 py-1 rounded text-xs font-bold ${
                        order.status === 'Pending' ? 'bg-yellow-100 text-yellow-700' : 
                        order.status === 'Delivered' ? 'bg-green-100 text-green-700' : 
                        order.status === 'Cancelled' ? 'bg-red-100 text-red-700' :
                        'bg-blue-100 text-blue-700'
                      }`}>
                        {order.status}
                      </span>
                    </td>
                    <td className="p-3 border-b">
                      <select value={order.status} onChange={(e) => updateStatus(order._id, e.target.value)} className="border rounded px-2 py-1 text-sm bg-white">
                        <option value="Pending">Pending</option>
                        <option value="Shipped">Shipped</option>
                        <option value="Delivered">Delivered</option>
                        <option value="Cancelled">Cancelled</option>
                      </select>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
};

export default AdminDashboard;