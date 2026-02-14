// Navbar.jsx - مع حالة تسجيل الدخول
import { Link, useNavigate } from 'react-router-dom';
import { useState, useEffect } from 'react';
import toast from 'react-hot-toast';

// أيقونات SVG (نفس الأيقونات السابقة مع إضافة Logout)

export default function Navbar() {
  const navigate = useNavigate();
  const [isOpen, setIsOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [user, setUser] = useState(null);
  const [cartCount] = useState(3);
  const [wishlistCount] = useState(2);
  const [isSearchFocused, setIsSearchFocused] = useState(false);
  const [hoveredLink, setHoveredLink] = useState(null);
  const [isWishlistHovered, setIsWishlistHovered] = useState(false);
  const [isCartHovered, setIsCartHovered] = useState(false);
  const [isUserHovered, setIsUserHovered] = useState(false);

  useEffect(() => {
    // التحقق من حالة تسجيل الدخول
    const currentUser = localStorage.getItem('currentUser');
    if (currentUser) {
      const userData = JSON.parse(currentUser);
      setIsLoggedIn(true);
      setUser(userData);
    }

    const handleScroll = () => {
      setIsScrolled(window.scrollY > 10);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleLogout = () => {
    localStorage.removeItem('currentUser');
    setIsLoggedIn(false);
    setUser(null);
    toast.success('تم تسجيل الخروج بنجاح');
    navigate('/');
  };

  return (
    <nav className={`
      fixed top-0 left-0 right-0 z-50 transition-all duration-500
      ${isScrolled 
        ? 'bg-white/95 backdrop-blur-xl shadow-[0_8px_32px_rgba(0,0,0,0.08)] border-b border-gray-100/50' 
        : 'bg-white/80 backdrop-blur-md shadow-sm'
      }
    `}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16 lg:h-20">
          
          {/* Logo */}
          <div className="flex items-center">
            <Link to="/" className="group relative flex items-center space-x-2">
              <div className="relative">
                <svg className="h-8 w-8 text-indigo-600 transition-all duration-300 group-hover:scale-110 group-hover:rotate-6 group-hover:text-purple-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z" />
                </svg>
                <svg className="absolute -top-2 -right-2 h-4 w-4 text-yellow-400 opacity-0 group-hover:opacity-100 transition-all duration-500 rotate-12 group-hover:rotate-0 animate-pulse" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9.813 15.904L9 18.75l-.813-2.846a4.5 4.5 0 00-3.09-3.09L2.25 12l2.846-.813a4.5 4.5 0 003.09-3.09L9 5.25l.813 2.846a4.5 4.5 0 003.09 3.09L15.75 12l-2.846.813a4.5 4.5 0 00-3.09 3.09z" />
                </svg>
              </div>
              <span className="text-2xl lg:text-3xl font-bold bg-gradient-to-r from-indigo-600 via-purple-600 to-pink-600 bg-clip-text text-transparent group-hover:scale-105 transition-transform duration-300">
                ShopToMa
              </span>
            </Link>
          </div>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center space-x-1 lg:space-x-2">
            {[
              { to: '/', label: 'Home' },
              { to: '/shop', label: 'Shop' },
              { to: '/categories', label: 'Categories' },
              { to: '/my-orders', label: 'Orders' },
              { to: '/about', label: 'About' },
              { to: '/contact', label: 'Contact' },
            ].map((link) => {
              const isHovered = hoveredLink === link.label;
              
              return (
                <Link
                  key={link.to}
                  to={link.to}
                  onMouseEnter={() => setHoveredLink(link.label)}
                  onMouseLeave={() => setHoveredLink(null)}
                  className={`
                    relative px-4 py-2.5 rounded-xl font-medium
                    transition-all duration-300 group
                    ${isHovered 
                      ? 'bg-gradient-to-r from-indigo-50 to-purple-50 text-indigo-600' 
                      : 'text-gray-700 hover:bg-gray-50'
                    }
                  `}
                >
                  <span className="relative">
                    {link.label}
                    <span className={`
                      absolute -bottom-1 left-0 h-0.5 bg-gradient-to-r from-indigo-600 to-purple-600
                      transition-all duration-300 ease-out
                      ${isHovered ? 'w-full' : 'w-0 group-hover:w-full'}
                    `} />
                  </span>
                </Link>
              );
            })}
          </div>

          {/* Search and Icons */}
          <div className="hidden md:flex items-center space-x-2 lg:space-x-3">
            
            {/* Search Bar */}
            <div className={`relative group transition-all duration-300 ${isSearchFocused ? 'scale-105' : 'scale-100'}`}>
              <div className="absolute inset-0 bg-gradient-to-r from-indigo-500 to-purple-500 rounded-full opacity-0 group-hover:opacity-20 blur-xl transition-opacity duration-300" />
              <input
                type="text"
                placeholder="Search products..."
                onFocus={() => setIsSearchFocused(true)}
                onBlur={() => setIsSearchFocused(false)}
                className={`
                  w-64 lg:w-80 pl-11 pr-4 py-2.5 rounded-full text-sm
                  transition-all duration-300 outline-none
                  ${isSearchFocused 
                    ? 'border-2 border-indigo-500 bg-white shadow-lg shadow-indigo-200' 
                    : 'border border-gray-200 bg-gray-50 hover:border-gray-300'
                  }
                  focus:ring-4 focus:ring-indigo-100
                `}
              />
              <svg className={`absolute left-3.5 top-3 h-4 w-4 transition-all duration-300 ${isSearchFocused ? 'text-indigo-600 scale-110 rotate-6' : 'text-gray-400 group-hover:text-indigo-500 group-hover:scale-110'}`} fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M21 21l-5.197-5.197m0 0A7.5 7.5 0 105.196 5.196a7.5 7.5 0 0010.607 10.607z" />
              </svg>
            </div>

            {/* Wishlist */}
            <Link 
              to="/wishlist"
              onMouseEnter={() => setIsWishlistHovered(true)}
              onMouseLeave={() => setIsWishlistHovered(false)}
              className="relative p-2.5 rounded-xl hover:bg-gradient-to-br hover:from-pink-50 hover:to-red-50 transition-all duration-300 group"
            >
              <div className="absolute inset-0 bg-gradient-to-br from-pink-500 to-red-500 rounded-xl opacity-0 group-hover:opacity-10 blur-md transition-opacity" />
              <svg className={`h-5 w-5 transition-all duration-300 ${isWishlistHovered ? 'text-red-500 scale-110' : 'text-gray-700 group-hover:text-red-500 group-hover:scale-110'}`} fill={isWishlistHovered ? "currentColor" : "none"} viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M21 8.25c0-2.485-2.099-4.5-4.688-4.5-1.935 0-3.597 1.126-4.312 2.733-.715-1.607-2.377-2.733-4.313-2.733C5.1 3.75 3 5.765 3 8.25c0 7.22 9 12 9 12s9-4.78 9-12z" />
              </svg>
              {wishlistCount > 0 && (
                <span className="absolute -top-1 -right-1 h-5 w-5 bg-gradient-to-br from-red-500 to-pink-500 text-white text-xs flex items-center justify-center rounded-full shadow-lg animate-pulse">
                  {wishlistCount}
                </span>
              )}
            </Link>

            {/* User Profile / Login */}
            {isLoggedIn ? (
              <div className="relative group">
                <button
                  onMouseEnter={() => setIsUserHovered(true)}
                  onMouseLeave={() => setIsUserHovered(false)}
                  className="flex items-center gap-2 p-2 rounded-xl hover:bg-gradient-to-br hover:from-blue-50 hover:to-indigo-50 transition-all duration-300"
                >
                  <div className="w-8 h-8 bg-gradient-to-br from-indigo-500 to-purple-600 rounded-full flex items-center justify-center text-white text-sm font-bold">
                    {user?.name?.charAt(0) || 'U'}
                  </div>
                  <span className="text-sm font-medium text-gray-700">{user?.name?.split(' ')[0]}</span>
                  <svg className="w-4 h-4 text-gray-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M19.5 8.25l-7.5 7.5-7.5-7.5" />
                  </svg>
                </button>

                {/* Dropdown Menu */}
                {isUserHovered && (
                  <div className="absolute right-0 mt-2 w-48 bg-white rounded-xl shadow-xl border border-gray-100 py-2 z-50">
                    <Link to="/profile" className="block px-4 py-2 text-sm text-gray-700 hover:bg-gray-50">Profile</Link>
                    <Link to="/my-orders" className="block px-4 py-2 text-sm text-gray-700 hover:bg-gray-50">My Orders</Link>
                    <Link to="/wishlist" className="block px-4 py-2 text-sm text-gray-700 hover:bg-gray-50">Wishlist</Link>
                    <div className="border-t border-gray-100 my-1"></div>
                    <button
                      onClick={handleLogout}
                      className="w-full text-left px-4 py-2 text-sm text-red-600 hover:bg-red-50"
                    >
                      Logout
                    </button>
                  </div>
                )}
              </div>
            ) : (
              <>
                <Link 
                  to="/login"
                  onMouseEnter={() => setIsUserHovered(true)}
                  onMouseLeave={() => setIsUserHovered(false)}
                  className="relative p-2.5 rounded-xl hover:bg-gradient-to-br hover:from-blue-50 hover:to-indigo-50 transition-all duration-300 group"
                >
                  <div className="absolute inset-0 bg-gradient-to-br from-blue-500 to-indigo-500 rounded-xl opacity-0 group-hover:opacity-10 blur-md" />
                  <svg className={`h-5 w-5 transition-all duration-300 ${isUserHovered ? 'text-indigo-600 scale-125 rotate-6' : 'text-gray-700 group-hover:text-indigo-600 group-hover:scale-110'}`} fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M15.75 6a3.75 3.75 0 11-7.5 0 3.75 3.75 0 017.5 0zM4.501 20.118a7.5 7.5 0 0114.998 0A17.933 17.933 0 0112 21.75c-2.676 0-5.216-.584-7.499-1.632z" />
                  </svg>
                </Link>

                <Link
                  to="/register"
                  className="px-4 py-2 bg-gradient-to-r from-indigo-500 to-purple-600 text-white text-sm font-medium rounded-xl hover:from-indigo-600 hover:to-purple-700 transition-all duration-300"
                >
                  Join Now
                </Link>
              </>
            )}

            {/* Cart */}
            <Link 
              to="/cart"
              onMouseEnter={() => setIsCartHovered(true)}
              onMouseLeave={() => setIsCartHovered(false)}
              className="relative p-2.5 rounded-xl hover:bg-gradient-to-br hover:from-indigo-50 hover:to-purple-50 transition-all duration-300 group"
            >
              <div className="absolute inset-0 bg-gradient-to-br from-indigo-500 to-purple-500 rounded-xl opacity-0 group-hover:opacity-10 blur-md" />
              <svg className={`h-5 w-5 transition-all duration-300 ${isCartHovered ? 'text-indigo-600 scale-125 -rotate-6' : 'text-gray-700 group-hover:text-indigo-600 group-hover:scale-110'}`} fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z" />
              </svg>
              {cartCount > 0 && (
                <>
                  <span className="absolute -top-1 -right-1 h-5 w-5 bg-gradient-to-br from-indigo-600 to-purple-600 text-white text-xs flex items-center justify-center rounded-full shadow-lg animate-bounceIn">
                    {cartCount}
                  </span>
                  <span className="absolute -top-1 -right-1 h-5 w-5 bg-indigo-600 rounded-full animate-ping opacity-75"></span>
                </>
              )}
            </Link>
          </div>

          {/* Mobile menu button */}
          <div className="md:hidden flex items-center space-x-3">
            <Link to="/cart" className="relative p-2 hover:bg-gray-100 rounded-xl">
              <svg className="h-6 w-6 text-gray-700" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z" />
              </svg>
              <span className="absolute -top-1 -right-1 h-5 w-5 bg-gradient-to-br from-indigo-600 to-purple-600 text-white text-xs flex items-center justify-center rounded-full shadow-lg">
                {cartCount}
              </span>
            </Link>
            
            <button onClick={() => setIsOpen(!isOpen)} className={`relative p-2.5 rounded-xl transition-all duration-300 ${isOpen ? 'bg-gradient-to-br from-indigo-600 to-purple-600 text-white shadow-lg scale-110' : 'bg-gray-100 text-gray-700 hover:bg-gray-200'}`}>
              {isOpen ? (
                <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M6 18L18 6M6 6l12 12" />
                </svg>
              ) : (
                <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M3.75 6.75h16.5M3.75 12h16.5m-16.5 5.25h16.5" />
                </svg>
              )}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile menu */}
      <div className={`md:hidden fixed inset-x-0 top-16 bg-white/95 backdrop-blur-xl border-t border-gray-100 shadow-2xl transition-all duration-500 ease-spring ${isOpen ? 'opacity-100 translate-y-0 visible' : 'opacity-0 -translate-y-8 invisible'}`}>
        <div className="px-4 py-6 space-y-5">
          
          {/* Search in mobile */}
          <div className="relative">
            <input type="text" placeholder="Search products..." className="w-full pl-12 pr-4 py-4 border-2 border-gray-100 rounded-2xl text-sm focus:outline-none focus:border-indigo-500 focus:ring-4 focus:ring-indigo-100 bg-white" />
            <svg className="absolute left-4 top-4 h-5 w-5 text-gray-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M21 21l-5.197-5.197m0 0A7.5 7.5 0 105.196 5.196a7.5 7.5 0 0010.607 10.607z" />
            </svg>
          </div>

          {/* Mobile Links */}
          <div className="space-y-2">
            {[
              { to: '/', label: 'Home' },
              { to: '/shop', label: 'Shop' },
              { to: '/categories', label: 'Categories' },
              { to: '/my-orders', label: 'Orders' },
              { to: '/wishlist', label: 'Wishlist' },
              { to: '/about', label: 'About' },
              { to: '/contact', label: 'Contact' },
            ].map((link, index) => (
              <Link
                key={link.to}
                to={link.to}
                onClick={() => setIsOpen(false)}
                className="flex items-center justify-between px-4 py-4 rounded-2xl hover:bg-gradient-to-r from-indigo-50 to-purple-50 transition-all duration-300"
              >
                <span className="font-medium text-gray-800">{link.label}</span>
                <svg className="h-5 w-5 text-gray-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 5l7 7-7 7" />
                </svg>
              </Link>
            ))}
          </div>

          {/* Auth buttons for mobile */}
          <div className="grid grid-cols-2 gap-3 pt-4 border-t-2 border-gray-100">
            {isLoggedIn ? (
              <>
                <div className="col-span-2 text-center text-gray-600 mb-2">
                  Logged in as <span className="font-bold text-indigo-600">{user?.name}</span>
                </div>
                <button
                  onClick={() => {
                    handleLogout();
                    setIsOpen(false);
                  }}
                  className="col-span-2 flex items-center justify-center px-4 py-4 bg-red-50 text-red-600 rounded-2xl font-medium hover:bg-red-100 transition-all"
                >
                  <svg className="h-5 w-5 mr-2" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M17 16l4-4m0 0l-4-4m4 4H7m6 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h4a3 3 0 013 3v1" />
                  </svg>
                  Logout
                </button>
              </>
            ) : (
              <>
                <Link
                  to="/login"
                  onClick={() => setIsOpen(false)}
                  className="flex items-center justify-center px-4 py-4 bg-gray-100 rounded-2xl text-gray-700 font-medium hover:bg-gray-200 transition-all"
                >
                  <svg className="h-5 w-5 mr-2" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M15.75 6a3.75 3.75 0 11-7.5 0 3.75 3.75 0 017.5 0zM4.501 20.118a7.5 7.5 0 0114.998 0A17.933 17.933 0 0112 21.75c-2.676 0-5.216-.584-7.499-1.632z" />
                  </svg>
                  Login
                </Link>
                <Link
                  to="/register"
                  onClick={() => setIsOpen(false)}
                  className="flex items-center justify-center px-4 py-4 bg-gradient-to-r from-indigo-600 to-purple-600 text-white rounded-2xl font-medium hover:shadow-xl transition-all"
                >
                  <svg className="h-5 w-5 mr-2 animate-pulse" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9.813 15.904L9 18.75l-.813-2.846a4.5 4.5 0 00-3.09-3.09L2.25 12l2.846-.813a4.5 4.5 0 003.09-3.09L9 5.25l.813 2.846a4.5 4.5 0 003.09 3.09L15.75 12l-2.846.813a4.5 4.5 0 00-3.09 3.09z" />
                  </svg>
                  Join Now
                </Link>
              </>
            )}
          </div>
        </div>
      </div>
    </nav>
  );
}