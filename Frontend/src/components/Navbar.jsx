import { useState } from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import useAuthStore from '../store/authStore';

const Navbar = () => {
  const { user, logout } = useAuthStore();
  const navigate = useNavigate();
  const location = useLocation(); 
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const logoutHandler = () => {
    logout();
    setIsMenuOpen(false); 
    navigate('/login');
  };

  const isActive = (path) => location.pathname === path;

  return (
    <nav className="bg-blue-800 text-white shadow-lg relative z-50">
      <div className="max-w-[1400px] mx-auto px-6 py-4 flex justify-between items-center">
        
        {/* KALIWA: LOGO LANG */}
        <Link to="/" className="text-2xl font-extrabold tracking-wider hover:text-gray-200 transition">
          CEGC SHOP
        </Link>

        {/* KANAN: LAHAT NG LINKS AT LOGOUT (DESKTOP) */}
        <div className="hidden md:flex items-center gap-8 text-base">
          
          {/* Navigation Links */}
          <div className="flex items-center gap-8">
            <Link 
              to="/" 
              className={`transition-colors font-medium ${isActive('/') ? 'text-yellow-400 border-b-2 border-yellow-400 pb-1' : 'text-gray-200 hover:text-white'}`}
            >
              Home
            </Link>
            
            {/* 👇 ITO YUNG BINAGO NATIN: CUSTOMER LANG ANG MAKAKAKITA NG CART AT MY ORDERS 👇 */}
            {user && user.role === 'customer' && (
              <>
                <Link 
                  to="/cart" 
                  className={`transition-colors font-medium ${isActive('/cart') ? 'text-yellow-400 border-b-2 border-yellow-400 pb-1' : 'text-gray-200 hover:text-white'}`}
                >
                  🛒 Cart
                </Link>
                <Link 
                  to="/myorders" 
                  className={`transition-colors font-medium ${isActive('/myorders') ? 'text-yellow-400 border-b-2 border-yellow-400 pb-1' : 'text-gray-200 hover:text-white'}`}
                >
                  My Orders
                </Link>
              </>
            )}

            {user?.role === 'admin' && (
              <>
                <Link 
                  to="/admin" 
                  className={`transition-colors font-medium ${isActive('/admin') ? 'text-yellow-400 border-b-2 border-yellow-400 pb-1' : 'text-gray-200 hover:text-white'}`}
                >
                  Dashboard
                </Link>
                <Link 
                  to="/admin/products" 
                  className={`transition-colors font-medium ${isActive('/admin/products') ? 'text-yellow-400 border-b-2 border-yellow-400 pb-1' : 'text-gray-200 hover:text-white'}`}
                >
                  Manage Products
                </Link>
              </>
            )}
          </div>

          {/* Divider at Auth Buttons (Logout/Login) */}
          <div className="flex items-center gap-4 border-l border-blue-600 pl-8">
            {user ? (
              <button onClick={logoutHandler} className="bg-red-500 text-sm font-semibold px-5 py-2.5 rounded-md hover:bg-red-600 transition shadow-sm">
                Logout
              </button>
            ) : (
              <>
                <Link to="/login" className="hover:text-gray-300 font-medium">Login</Link>
                <Link to="/register" className="bg-white text-blue-800 px-5 py-2.5 rounded-md hover:bg-gray-100 transition font-bold shadow-sm">Register</Link>
              </>
            )}
          </div>

        </div>

        {/* HAMBURGER BUTTON (Mobile) */}
        <button 
          className="md:hidden text-3xl focus:outline-none"
          onClick={() => setIsMenuOpen(!isMenuOpen)}
        >
          {isMenuOpen ? '✕' : '☰'}
        </button>
      </div>

      {/* MOBILE MENU */}
      {isMenuOpen && (
        <div className="md:hidden bg-blue-900 px-4 pt-2 pb-6 space-y-4 flex flex-col shadow-xl absolute w-full border-t border-blue-700">
          <Link to="/" onClick={() => setIsMenuOpen(false)} className={`font-semibold pb-2 border-b border-blue-700 ${isActive('/') ? 'text-yellow-400' : 'text-white'}`}>Home</Link>
          
          {/* 👇 ITO RIN, CUSTOMER LANG ANG MAKAKAKITA SA MOBILE 👇 */}
          {user && user.role === 'customer' && (
            <>
              <Link to="/cart" onClick={() => setIsMenuOpen(false)} className={`font-semibold pb-2 border-b border-blue-700 ${isActive('/cart') ? 'text-yellow-400' : 'text-white'}`}>🛒 Cart</Link>
              <Link to="/myorders" onClick={() => setIsMenuOpen(false)} className={`font-semibold pb-2 border-b border-blue-700 ${isActive('/myorders') ? 'text-yellow-400' : 'text-white'}`}>My Orders</Link>
            </>
          )}

          {user ? (
            <>
              {user.role === 'admin' && (
                <>
                  <Link to="/admin" onClick={() => setIsMenuOpen(false)} className={`font-semibold pb-2 border-b border-blue-700 ${isActive('/admin') ? 'text-yellow-400' : 'text-white'}`}>Dashboard</Link>
                  <Link to="/admin/products" onClick={() => setIsMenuOpen(false)} className={`font-semibold pb-2 border-b border-blue-700 ${isActive('/admin/products') ? 'text-yellow-400' : 'text-white'}`}>Manage Products</Link>
                </>
              )}
              <button onClick={logoutHandler} className="bg-red-500 text-center px-4 py-3 rounded-md font-bold hover:bg-red-600 transition mt-2 shadow-sm">Logout</button>
            </>
          ) : (
            <>
              <Link to="/login" onClick={() => setIsMenuOpen(false)} className="hover:text-gray-300 font-semibold border-b border-blue-700 pb-2">Login</Link>
              <Link to="/register" onClick={() => setIsMenuOpen(false)} className="bg-white text-center text-blue-800 px-4 py-3 rounded-md hover:bg-gray-100 transition font-bold shadow-sm">Register</Link>
            </>
          )}
        </div>
      )}
    </nav>
  );
};

export default Navbar;