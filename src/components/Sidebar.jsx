import { NavLink } from "react-router-dom";
import { 
  FiHome, 
  FiPackage, 
  FiFolder, 
  FiShoppingCart,
  FiSettings,
  FiLogOut,
  FiUsers,
  FiBarChart2,
  FiDollarSign
} from 'react-icons/fi';
import { HiOutlineShoppingBag } from 'react-icons/hi';
import { FaTshirt, FaMobileAlt, FaLaptop } from 'react-icons/fa';

export default function Sidebar() {
  const menuItems = [
    { to: "/", label: "Dashboard", icon: <FiHome size={20} /> },
    { to: "/products", label: "Products", icon: <FiPackage size={20} /> },
    { to: "/categories", label: "Categories", icon: <FiFolder size={20} /> },
    { to: "/orders", label: "Orders", icon: <FiShoppingCart size={20} /> },
    { to: "/users", label: "Users", icon: <FiUsers size={20} /> },
  ];

  const storeStats = [
    { label: "Revenue", value: "EGP 45,800", icon: <FiDollarSign size={16} />, trend: "+12%" },
    { label: "Conversion", value: "3.2%", icon: <FiBarChart2 size={16} />, trend: "+0.5%" },
  ];

  const topCategories = [
    { name: "Electronics", icon: <FaMobileAlt size={14} />, count: 42 },
    { name: "Fashion", icon: <FaTshirt size={14} />, count: 38 },
    { name: "Computers", icon: <FaLaptop size={14} />, count: 25 },
  ];

  return (
    <div className="flex flex-col w-64 bg-gray-900 text-gray-100 min-h-screen">
      {/* Logo */}
      <div className="p-6 border-b border-gray-800">
        <h1 className="text-2xl font-bold flex items-center gap-3">
          <HiOutlineShoppingBag size={28} className="text-primary" />
          <span className="text-white">EcomDash</span>
        </h1>
        <p className="text-gray-400 text-sm mt-1">Admin Panel</p>
      </div>

      {/* Store Stats */}
      <div className="p-4 border-b border-gray-800">
        <div className="space-y-3">
          {storeStats.map((stat, index) => (
            <div key={index} className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <div className="p-1.5 bg-gray-800 rounded-lg">
                  {stat.icon}
                </div>
                <span className="text-sm text-gray-300">{stat.label}</span>
              </div>
              <div className="text-right">
                <p className="font-semibold text-white">{stat.value}</p>
                <p className="text-xs text-green-400">{stat.trend}</p>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Navigation */}
      <nav className="flex-1 p-4">
        <p className="text-xs text-gray-400 uppercase tracking-wider mb-3 px-2">MAIN MENU</p>
        <div className="space-y-1">
          {menuItems.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              className={({ isActive }) =>
                `flex items-center gap-3 px-4 py-3 rounded-lg transition-all duration-200 ${
                  isActive
                    ? "bg-primary text-white shadow-lg"
                    : "text-gray-300 hover:bg-gray-800"
                }`
              }
            >
              <div className={`p-1.5 rounded-lg ${location.pathname === item.to ? 'bg-white/20' : 'bg-gray-800'}`}>
                {item.icon}
              </div>
              <span className="font-medium">{item.label}</span>
              {item.to.includes('/products') && (
                <span className="ml-auto bg-red-500 text-white text-xs px-2 py-1 rounded-full">120</span>
              )}
            </NavLink>
          ))}
        </div>

        {/* Top Categories */}
        <div className="mt-8">
          <p className="text-xs text-gray-400 uppercase tracking-wider mb-3 px-2">TOP CATEGORIES</p>
          <div className="space-y-2">
            {topCategories.map((cat, index) => (
              <div key={index} className="flex items-center justify-between px-2 py-2 hover:bg-gray-800 rounded-lg transition-colors">
                <div className="flex items-center gap-3">
                  <div className="p-1.5 bg-gray-800 rounded-lg">
                    {cat.icon}
                  </div>
                  <span className="text-sm text-gray-300">{cat.name}</span>
                </div>
                <span className="bg-gray-800 text-white text-xs px-2 py-1 rounded-full">{cat.count}</span>
              </div>
            ))}
          </div>
        </div>
      </nav>

      {/* Footer */}
      <div className="p-4 border-t border-gray-800">
        <div className="mb-4">
          <button className="flex items-center gap-3 px-4 py-3 text-gray-300 hover:bg-gray-800 rounded-lg w-full transition-colors">
            <div className="p-1.5 bg-gray-800 rounded-lg">
              <FiSettings size={18} />
            </div>
            <span className="font-medium">Settings</span>
          </button>
        </div>
        
        <button className="flex items-center gap-3 px-4 py-3 text-red-400 hover:bg-red-900/20 rounded-lg w-full transition-colors">
          <div className="p-1.5 bg-red-900/30 rounded-lg">
            <FiLogOut size={18} />
          </div>
          <span className="font-medium">Logout</span>
        </button>

        {/* User Profile */}
        <div className="mt-4 pt-4 border-t border-gray-800">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-gradient-to-r from-primary to-purple-600 rounded-full flex items-center justify-center">
              <FiUsers size={18} />
            </div>
            <div>
              <p className="font-medium text-white">Fatma Mohammed</p>
              <p className="text-xs text-gray-400">Admin</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}