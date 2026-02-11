import { FiSearch, FiBell, FiChevronDown, FiPlus, FiGrid, FiList, FiShoppingBag } from 'react-icons/fi';
import { HiOutlineUser, HiOutlineCog, HiOutlineLogout } from 'react-icons/hi';
import { useNavigate, useLocation } from 'react-router-dom';
import { useState } from 'react';

export default function Navbar() {
  const navigate = useNavigate();
  const location = useLocation();
  const [showQuickMenu, setShowQuickMenu] = useState(false);

  // تحديد العنوان بناءً على الـpath الحالي
  const getPageTitle = () => {
    const path = location.pathname;
    if (path === '/') return 'Dashboard';
    if (path.includes('/products')) return 'Products';
    if (path.includes('/categories')) return 'Categories';
    if (path.includes('/orders')) return 'Orders';
    return 'Dashboard';
  };

  const quickActions = [
    {
      label: 'Add Product',
      icon: <FiPlus size={18} />,
      action: () => navigate('/products/add'),
      color: 'text-blue-600 bg-blue-50 hover:bg-blue-100'
    },
    {
      label: 'Add Category',
      icon: <FiPlus size={18} />,
      action: () => navigate('/categories/add'),
      color: 'text-green-600 bg-green-50 hover:bg-green-100'
    },
    {
      label: 'View Orders',
      icon: <FiShoppingBag size={18} />,
      action: () => navigate('/orders'),
      color: 'text-purple-600 bg-purple-50 hover:bg-purple-100'
    },
    {
      label: 'All Products',
      icon: <FiGrid size={18} />,
      action: () => navigate('/products'),
      color: 'text-orange-600 bg-orange-50 hover:bg-orange-100'
    },
  ];

  return (
    <header className="bg-white border-b border-gray-200 px-6 py-4">
      <div className="flex items-center justify-between">
        {/* Page Title and Breadcrumb */}
        <div className="flex items-center gap-4">
          <h1 className="text-xl font-bold text-gray-800">{getPageTitle()}</h1>
          
          {/* Breadcrumb */}
          <div className="hidden md:flex items-center gap-2 text-sm text-gray-500">
            <span>Dashboard</span>
            <FiChevronDown size={16} className="rotate-270" />
            <span className="text-primary font-medium">{getPageTitle()}</span>
          </div>
        </div>

        {/* Search and Actions */}
        <div className="flex items-center gap-4">
          {/* Quick Actions Dropdown */}
          <div className="relative">
            <button
              onClick={() => setShowQuickMenu(!showQuickMenu)}
              className="flex items-center gap-2 px-4 py-2 bg-primary text-white rounded-lg hover:bg-primary/90 transition-colors"
            >
              <FiPlus size={18} />
              <span>Quick Actions</span>
              <FiChevronDown size={16} />
            </button>

            {showQuickMenu && (
              <div className="absolute right-0 mt-2 w-64 bg-white rounded-xl shadow-xl border border-gray-200 py-2 z-50">
                <div className="px-4 py-2 border-b border-gray-100">
                  <p className="text-sm font-medium text-gray-700">Quick Navigation</p>
                  <p className="text-xs text-gray-500">Jump to sections</p>
                </div>
                
                <div className="py-1">
                  {quickActions.map((action, index) => (
                    <button
                      key={index}
                      onClick={() => {
                        action.action();
                        setShowQuickMenu(false);
                      }}
                      className={`w-full flex items-center gap-3 px-4 py-3 ${action.color} transition-colors`}
                    >
                      {action.icon}
                      <span className="font-medium">{action.label}</span>
                    </button>
                  ))}
                </div>

                <div className="border-t border-gray-100 pt-2">
                  <button
                    onClick={() => navigate('/')}
                    className="w-full flex items-center gap-3 px-4 py-2 text-gray-700 hover:bg-gray-100"
                  >
                    <FiGrid size={18} />
                    <span>Dashboard Home</span>
                  </button>
                </div>
              </div>
            )}
          </div>

          {/* Search Bar */}
          <div className="hidden lg:block flex-1 max-w-md">
            <div className="relative">
              <FiSearch className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" size={20} />
              <input
                type="text"
                placeholder="Search products, orders, customers..."
                className="w-full pl-10 pr-4 py-2 bg-gray-50 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent"
              />
            </div>
          </div>

          {/* Notifications */}
          <button className="relative p-2 hover:bg-gray-100 rounded-lg">
            <FiBell size={22} className="text-gray-600" />
            <span className="absolute top-1 right-1 w-2 h-2 bg-red-500 rounded-full"></span>
          </button>

          {/* User Profile */}
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-gradient-to-r from-primary to-purple-600 rounded-full flex items-center justify-center text-white font-bold">
              <HiOutlineUser size={20} />
            </div>
            <div className="hidden md:block">
              <p className="font-medium text-gray-800">Fatma Mohammed</p>
              <p className="text-sm text-gray-500">Admin</p>
            </div>
            <FiChevronDown className="text-gray-400" size={20} />
          </div>
        </div>
      </div>

      {/* Mobile Search Bar */}
      <div className="lg:hidden mt-4">
        <div className="relative">
          <FiSearch className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" size={20} />
          <input
            type="text"
            placeholder="Search..."
            className="w-full pl-10 pr-4 py-2 bg-gray-50 border border-gray-200 rounded-lg"
          />
        </div>
      </div>
    </header>
  );
}