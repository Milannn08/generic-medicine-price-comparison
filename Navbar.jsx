import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { HiMenu, HiX, HiSearch, HiUser, HiLogout, HiHome, HiCollection, HiLocationMarker, HiChartBar, HiCog } from 'react-icons/hi';
import { FaCapsules } from 'react-icons/fa';

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/');
  };

  return (
    <nav className="bg-white/90 backdrop-blur-md border-b border-gray-100 sticky top-0 z-50 shadow-sm">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-16">
          {/* Logo */}
          <Link to="/" className="flex items-center gap-2 group">
            <div className="w-10 h-10 rounded-xl gradient-bg flex items-center justify-center shadow-lg shadow-primary-200 group-hover:shadow-primary-300 transition-all">
              <FaCapsules className="text-white text-lg" />
            </div>
            <div className="hidden sm:block">
              <span className="text-xl font-bold gradient-text">MedCompare</span>
              <span className="block text-[10px] text-gray-400 -mt-1 font-medium">PMBJP Price Comparison</span>
            </div>
          </Link>

          {/* Desktop Nav */}
          <div className="hidden md:flex items-center gap-1">
            <NavLink to="/" icon={<HiHome />} label="Home" />
            <NavLink to="/search" icon={<HiSearch />} label="Search" />
            <NavLink to="/stores" icon={<HiLocationMarker />} label="Stores" />
            {user && user.role === 'user' && <NavLink to="/dashboard" icon={<HiChartBar />} label="Dashboard" />}
            {user && user.role === 'admin' && <NavLink to="/admin" icon={<HiCog />} label="Admin" />}
          </div>

          {/* Auth Buttons */}
          <div className="hidden md:flex items-center gap-3">
            {user ? (
              <div className="flex items-center gap-3">
                <div className="flex items-center gap-2 px-3 py-1.5 bg-primary-50 rounded-xl">
                  <div className="w-7 h-7 rounded-full bg-primary-500 flex items-center justify-center">
                    <span className="text-white text-xs font-bold">{user.name?.charAt(0).toUpperCase()}</span>
                  </div>
                  <span className="text-sm font-medium text-primary-800">{user.name}</span>
                </div>
                <button onClick={handleLogout} className="p-2 text-gray-400 hover:text-red-500 hover:bg-red-50 rounded-xl transition-all" title="Logout">
                  <HiLogout className="text-xl" />
                </button>
              </div>
            ) : (
              <>
                <Link to="/login" className="px-4 py-2 text-sm font-medium text-primary-700 hover:bg-primary-50 rounded-xl transition-all">Login</Link>
                <Link to="/signup" className="px-4 py-2 text-sm font-medium text-white bg-primary-600 hover:bg-primary-700 rounded-xl transition-all shadow-md shadow-primary-200">Sign Up</Link>
              </>
            )}
          </div>

          {/* Mobile menu button */}
          <button onClick={() => setIsOpen(!isOpen)} className="md:hidden p-2 rounded-xl hover:bg-gray-100 transition-all">
            {isOpen ? <HiX className="text-2xl" /> : <HiMenu className="text-2xl" />}
          </button>
        </div>
      </div>

      {/* Mobile menu */}
      {isOpen && (
        <div className="md:hidden bg-white border-t border-gray-100 animate-slide-up">
          <div className="px-4 py-4 space-y-2">
            <MobileLink to="/" label="Home" onClick={() => setIsOpen(false)} />
            <MobileLink to="/search" label="Search Medicines" onClick={() => setIsOpen(false)} />
            <MobileLink to="/stores" label="Find Stores" onClick={() => setIsOpen(false)} />
            {user && user.role === 'user' && <MobileLink to="/dashboard" label="Dashboard" onClick={() => setIsOpen(false)} />}
            {user && user.role === 'admin' && <MobileLink to="/admin" label="Admin Panel" onClick={() => setIsOpen(false)} />}
            <hr className="my-2" />
            {user ? (
              <button onClick={() => { handleLogout(); setIsOpen(false); }} className="w-full text-left px-4 py-3 text-red-600 hover:bg-red-50 rounded-xl font-medium transition-all">Logout</button>
            ) : (
              <>
                <MobileLink to="/login" label="Login" onClick={() => setIsOpen(false)} />
                <MobileLink to="/signup" label="Sign Up" onClick={() => setIsOpen(false)} />
              </>
            )}
          </div>
        </div>
      )}
    </nav>
  );
};

const NavLink = ({ to, icon, label }) => (
  <Link to={to} className="flex items-center gap-1.5 px-3 py-2 text-sm font-medium text-gray-600 hover:text-primary-700 hover:bg-primary-50 rounded-xl transition-all">
    {icon}{label}
  </Link>
);

const MobileLink = ({ to, label, onClick }) => (
  <Link to={to} onClick={onClick} className="block px-4 py-3 text-gray-700 hover:bg-primary-50 hover:text-primary-700 rounded-xl font-medium transition-all">
    {label}
  </Link>
);

export default Navbar;
