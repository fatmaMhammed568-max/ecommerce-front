import { useState } from "react";
import { Link } from "react-router-dom";
import { 
  FiPlus, 
  FiEdit, 
  FiTrash2, 
  FiSearch, 
  FiFilter, 
  FiEye,
  FiTrendingUp,
  FiGrid,
  FiList,
  FiDownload,
  FiStar,
  FiPackage,
  FiShoppingCart,
  FiDollarSign,
  FiTag
} from 'react-icons/fi';
import { 
  FaBoxOpen, 
  FaRegStar,
  FaStar,
  FaMobileAlt,
  FaLaptop,
  FaHeadphones,
  FaTshirt,
  FaHome,
  FaGem,
  FaChartBar
} from 'react-icons/fa';

export default function Products() {
  const [viewMode, setViewMode] = useState("grid"); // "grid" or "list"
  
  const products = [
    { 
      id: 1, 
      name: "iPhone 15 Pro Max", 
      price: 30000, 
      originalPrice: 32000,
      qty: 15, 
      category: "Electronics", 
      status: "In Stock", 
      sku: "IPH15-PRO-MAX", 
      sales: 42,
      rating: 4.8,
      reviews: 128,
      icon: <FaMobileAlt className="text-blue-500" />,
      badge: "Bestseller",
      color: "bg-gradient-to-br from-blue-50 to-blue-100 border-blue-200",
      categoryColor: "bg-blue-100 text-blue-800"
    },
    { 
      id: 2, 
      name: "MacBook Pro M3", 
      price: 65000, 
      originalPrice: 68000,
      qty: 8, 
      category: "Electronics", 
      status: "Low Stock", 
      sku: "MBP-M3-14", 
      sales: 28,
      rating: 4.9,
      reviews: 94,
      icon: <FaLaptop className="text-purple-500" />,
      badge: "Featured",
      color: "bg-gradient-to-br from-purple-50 to-purple-100 border-purple-200",
      categoryColor: "bg-purple-100 text-purple-800"
    },
    { 
      id: 3, 
      name: "AirPods Pro 2", 
      price: 5000, 
      originalPrice: 5500,
      qty: 32, 
      category: "Accessories", 
      status: "In Stock", 
      sku: "AIRPODS-PRO2", 
      sales: 156,
      rating: 4.7,
      reviews: 256,
      icon: <FaHeadphones className="text-emerald-500" />,
      badge: "Trending",
      color: "bg-gradient-to-br from-emerald-50 to-emerald-100 border-emerald-200",
      categoryColor: "bg-emerald-100 text-emerald-800"
    },
    { 
      id: 4, 
      name: "Designer Handbag", 
      price: 12000, 
      originalPrice: 15000,
      qty: 5, 
      category: "Fashion", 
      status: "In Stock", 
      sku: "BAG-DES-001", 
      sales: 18,
      rating: 4.5,
      reviews: 42,
      icon: <FaTshirt className="text-pink-500" />,
      badge: "New",
      color: "bg-gradient-to-br from-pink-50 to-pink-100 border-pink-200",
      categoryColor: "bg-pink-100 text-pink-800"
    },
    { 
      id: 5, 
      name: "Wireless Speaker", 
      price: 3500, 
      originalPrice: 4000,
      qty: 0, 
      category: "Electronics", 
      status: "Out of Stock", 
      sku: "SPEAKER-WL-01", 
      sales: 87,
      rating: 4.3,
      reviews: 76,
      icon: <FaHeadphones className="text-orange-500" />,
      badge: "Sale",
      color: "bg-gradient-to-br from-orange-50 to-orange-100 border-orange-200",
      categoryColor: "bg-orange-100 text-orange-800"
    },
    { 
      id: 6, 
      name: "Smart Watch Series 8", 
      price: 8900, 
      originalPrice: 9500,
      qty: 12, 
      category: "Wearables", 
      status: "In Stock", 
      sku: "WATCH-SMART-8", 
      sales: 63,
      rating: 4.6,
      reviews: 112,
      icon: <FaGem className="text-indigo-500" />,
      badge: "Popular",
      color: "bg-gradient-to-br from-indigo-50 to-indigo-100 border-indigo-200",
      categoryColor: "bg-indigo-100 text-indigo-800"
    },
  ];

  const statusColors = {
    "In Stock": "bg-emerald-100 text-emerald-800 border border-emerald-200",
    "Low Stock": "bg-amber-100 text-amber-800 border border-amber-200",
    "Out of Stock": "bg-red-100 text-red-800 border border-red-200",
  };

  const badgeColors = {
    "Bestseller": "bg-gradient-to-r from-red-500 to-pink-500 text-white",
    "Featured": "bg-gradient-to-r from-blue-500 to-cyan-500 text-white",
    "Trending": "bg-gradient-to-r from-emerald-500 to-teal-500 text-white",
    "New": "bg-gradient-to-r from-purple-500 to-pink-500 text-white",
    "Sale": "bg-gradient-to-r from-orange-500 to-red-500 text-white",
    "Popular": "bg-gradient-to-r from-indigo-500 to-purple-500 text-white",
  };

  // حساب الخصم
  const calculateDiscount = (price, originalPrice) => {
    return Math.round(((originalPrice - price) / originalPrice) * 100);
  };

  // عرض النجوم
  const renderStars = (rating) => {
    const stars = [];
    const fullStars = Math.floor(rating);
    const hasHalfStar = rating % 1 >= 0.5;
    
    for (let i = 0; i < 5; i++) {
      if (i < fullStars) {
        stars.push(<FaStar key={i} className="text-yellow-400" size={12} />);
      } else if (i === fullStars && hasHalfStar) {
        stars.push(<FaStar key={i} className="text-yellow-400" size={12} />);
      } else {
        stars.push(<FaRegStar key={i} className="text-gray-300" size={12} />);
      }
    }
    return stars;
  };

  return (
    <div>
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between mb-8">
        <div>
          <h1 className="text-2xl font-bold text-gray-800">Products</h1>
          <p className="text-gray-500 mt-1">Manage your product inventory and listings</p>
        </div>
        
        <div className="flex items-center gap-3 mt-4 md:mt-0">
          <button className="inline-flex items-center gap-2 bg-white border border-gray-300 text-gray-700 font-medium py-2.5 px-4 rounded-xl hover:bg-gray-50">
            <FiDownload size={18} />
            Export
          </button>
          <button className="inline-flex items-center gap-2 bg-white border border-gray-300 text-gray-700 font-medium py-2.5 px-4 rounded-xl hover:bg-gray-50">
            <FaChartBar size={18} />
            Analytics
          </button>
          <Link 
            to="/products/add" 
            className="inline-flex items-center gap-2 bg-gradient-to-r from-primary to-purple-600 text-white font-semibold py-2.5 px-5 rounded-xl hover:shadow-lg transition-all duration-300"
          >
            <FiPlus size={18} />
            Add Product
          </Link>
        </div>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-8">
        <div className="bg-gradient-to-r from-blue-50 to-blue-100 border border-blue-200 p-5 rounded-xl shadow-sm">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-blue-700 font-medium">Total Products</p>
              <h3 className="text-2xl font-bold text-gray-800 mt-1">120</h3>
              <p className="text-xs text-blue-600 mt-1 flex items-center gap-1">
                <FiTrendingUp size={12} />
                +8 this month
              </p>
            </div>
            <div className="p-3 bg-white rounded-lg shadow-sm">
              <FiPackage size={24} className="text-blue-600" />
            </div>
          </div>
        </div>

        <div className="bg-gradient-to-r from-emerald-50 to-emerald-100 border border-emerald-200 p-5 rounded-xl shadow-sm">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-emerald-700 font-medium">In Stock</p>
              <h3 className="text-2xl font-bold text-gray-800 mt-1">98</h3>
              <p className="text-xs text-emerald-600 mt-1">Available now</p>
            </div>
            <div className="p-3 bg-white rounded-lg shadow-sm">
              <FaBoxOpen size={24} className="text-emerald-600" />
            </div>
          </div>
        </div>

        <div className="bg-gradient-to-r from-amber-50 to-amber-100 border border-amber-200 p-5 rounded-xl shadow-sm">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-amber-700 font-medium">Low Stock</p>
              <h3 className="text-2xl font-bold text-gray-800 mt-1">15</h3>
              <p className="text-xs text-amber-600 mt-1">Need restocking</p>
            </div>
            <div className="p-3 bg-white rounded-lg shadow-sm">
              <FiShoppingCart size={24} className="text-amber-600" />
            </div>
          </div>
        </div>

        <div className="bg-gradient-to-r from-purple-50 to-purple-100 border border-purple-200 p-5 rounded-xl shadow-sm">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-purple-700 font-medium">Total Value</p>
              <h3 className="text-2xl font-bold text-gray-800 mt-1">EGP 2.4M</h3>
              <p className="text-xs text-purple-600 mt-1">Inventory value</p>
            </div>
            <div className="p-3 bg-white rounded-lg shadow-sm">
              <FiDollarSign size={24} className="text-purple-600" />
            </div>
          </div>
        </div>
      </div>

      {/* Search & Filters */}
      <div className="bg-white rounded-xl border border-gray-100 shadow-lg p-4 mb-6">
        <div className="flex flex-col md:flex-row md:items-center gap-4">
          {/* Search */}
          <div className="flex-1">
            <div className="relative">
              <FiSearch className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" size={20} />
              <input
                type="text"
                placeholder="Search products by name, SKU, or category..."
                className="w-full pl-10 pr-4 py-2.5 bg-gray-50 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent"
              />
            </div>
          </div>

          {/* Filters */}
          <div className="flex flex-wrap gap-3">
            <select className="bg-white border border-gray-300 text-gray-700 py-2.5 px-4 rounded-xl focus:outline-none focus:ring-2 focus:ring-primary">
              <option>All Categories</option>
              <option>Electronics</option>
              <option>Fashion</option>
              <option>Home & Living</option>
            </select>
            
            <select className="bg-white border border-gray-300 text-gray-700 py-2.5 px-4 rounded-xl focus:outline-none focus:ring-2 focus:ring-primary">
              <option>All Status</option>
              <option>In Stock</option>
              <option>Low Stock</option>
              <option>Out of Stock</option>
            </select>
            
            <button className="inline-flex items-center gap-2 bg-gray-100 text-gray-700 font-medium py-2.5 px-4 rounded-xl hover:bg-gray-200">
              <FiFilter size={18} />
              More Filters
            </button>
          </div>
        </div>
      </div>

      {/* View Toggle & Actions */}
      <div className="flex items-center justify-between mb-6">
        <div className="flex items-center gap-2">
          <button 
            onClick={() => setViewMode("grid")}
            className={`p-2 rounded-lg ${viewMode === "grid" ? "bg-primary text-white" : "bg-gray-100 text-gray-600"}`}
          >
            <FiGrid size={20} />
          </button>
          <button 
            onClick={() => setViewMode("list")}
            className={`p-2 rounded-lg ${viewMode === "list" ? "bg-primary text-white" : "bg-gray-100 text-gray-600"}`}
          >
            <FiList size={20} />
          </button>
          <span className="text-sm text-gray-500 ml-2">
            {products.length} products found
          </span>
        </div>
        
        <div className="flex items-center gap-3">
          <button className="text-sm text-gray-600 hover:text-primary">
            Bulk Actions
          </button>
          <button className="text-sm text-gray-600 hover:text-primary">
            Import Products
          </button>
        </div>
      </div>

      {/* Products Grid View */}
      {viewMode === "grid" ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {products.map(product => (
            <div 
              key={product.id} 
              className={`${product.color} rounded-xl border p-5 hover:shadow-xl transition-all duration-300 hover:scale-[1.02]`}
            >
              {/* Product Header */}
              <div className="flex items-start justify-between mb-4">
                <div className="flex items-center gap-3">
                  <div className="p-3 bg-white rounded-xl shadow-sm">
                    {product.icon}
                  </div>
                  <div>
                    <h3 className="font-bold text-gray-800">{product.name}</h3>
                    <span className={`inline-block px-2 py-1 rounded-md text-xs font-medium ${product.categoryColor} mt-1`}>
                      {product.category}
                    </span>
                  </div>
                </div>
                
                <div className="flex flex-col items-end gap-2">
                  <span className={`inline-flex items-center px-3 py-1 rounded-full text-xs font-medium ${statusColors[product.status]}`}>
                    {product.status}
                  </span>
                  {product.badge && (
                    <span className={`inline-flex items-center px-3 py-1 rounded-full text-xs font-medium ${badgeColors[product.badge]}`}>
                      {product.badge}
                    </span>
                  )}
                </div>
              </div>

              {/* Product Details */}
              <div className="space-y-3 mb-4">
                <div className="flex items-center justify-between">
                  <span className="text-sm text-gray-600 flex items-center gap-1">
                    <FiTag size={12} />
                    SKU
                  </span>
                  <span className="text-sm font-medium text-gray-800">{product.sku}</span>
                </div>
                
                <div className="flex items-center justify-between">
                  <span className="text-sm text-gray-600">Price</span>
                  <div className="flex flex-col items-end">
                    <span className="text-lg font-bold text-gray-800">{product.price.toLocaleString()} EGP</span>
                    {product.originalPrice > product.price && (
                      <span className="text-sm text-gray-400 line-through">
                        {product.originalPrice.toLocaleString()} EGP
                      </span>
                    )}
                  </div>
                </div>
                
                {product.originalPrice > product.price && (
                  <div className="flex items-center justify-between">
                    <span className="text-sm text-gray-600">Discount</span>
                    <span className="text-sm font-bold text-red-600">
                      {calculateDiscount(product.price, product.originalPrice)}% OFF
                    </span>
                  </div>
                )}
                
                <div className="flex items-center justify-between">
                  <span className="text-sm text-gray-600">Quantity</span>
                  <span className={`font-semibold ${product.qty === 0 ? 'text-red-600' : product.qty <= 10 ? 'text-amber-600' : 'text-emerald-600'}`}>
                    {product.qty} units
                  </span>
                </div>
                
                <div className="flex items-center justify-between">
                  <span className="text-sm text-gray-600">Sales</span>
                  <span className="text-sm font-medium text-gray-800">{product.sales} sold</span>
                </div>
                
                <div className="flex items-center justify-between">
                  <span className="text-sm text-gray-600">Rating</span>
                  <div className="flex items-center gap-2">
                    <div className="flex items-center">
                      {renderStars(product.rating)}
                    </div>
                    <span className="text-sm text-gray-600">({product.reviews})</span>
                  </div>
                </div>
              </div>

              {/* Actions */}
              <div className="flex items-center justify-between pt-4 border-t border-gray-300/30">
                <div className="flex gap-3">
                  <Link
                    to={`/products/${product.id}`}
                    className="inline-flex items-center gap-1 text-sm text-gray-700 hover:text-primary font-medium"
                  >
                    <FiEye size={14} />
                    View
                  </Link>
                  <Link
                    to={`/products/edit/${product.id}`}
                    className="inline-flex items-center gap-1 text-sm text-blue-600 hover:text-blue-800 font-medium"
                  >
                    <FiEdit size={14} />
                    Edit
                  </Link>
                </div>
                
                <button className="inline-flex items-center gap-1 text-sm text-red-600 hover:text-red-800 font-medium">
                  <FiTrash2 size={14} />
                  Delete
                </button>
              </div>
            </div>
          ))}
        </div>
      ) : (
        /* Products List View */
        <div className="bg-white rounded-xl border border-gray-100 shadow-lg overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="bg-gray-50">
                  <th className="text-left py-4 px-6 text-sm font-semibold text-gray-700 uppercase tracking-wider">Product</th>
                  <th className="text-left py-4 px-6 text-sm font-semibold text-gray-700 uppercase tracking-wider">Category</th>
                  <th className="text-left py-4 px-6 text-sm font-semibold text-gray-700 uppercase tracking-wider">Price</th>
                  <th className="text-left py-4 px-6 text-sm font-semibold text-gray-700 uppercase tracking-wider">Quantity</th>
                  <th className="text-left py-4 px-6 text-sm font-semibold text-gray-700 uppercase tracking-wider">Status</th>
                  <th className="text-left py-4 px-6 text-sm font-semibold text-gray-700 uppercase tracking-wider">Sales</th>
                  <th className="text-left py-4 px-6 text-sm font-semibold text-gray-700 uppercase tracking-wider">Rating</th>
                  <th className="text-left py-4 px-6 text-sm font-semibold text-gray-700 uppercase tracking-wider">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-200">
                {products.map(product => (
                  <tr key={product.id} className="hover:bg-gray-50 transition-colors">
                    <td className="py-4 px-6">
                      <div className="flex items-center gap-3">
                        <div className={`${product.color.replace('border', '').replace('200', '100')} p-2 rounded-lg border`}>
                          {product.icon}
                        </div>
                        <div>
                          <p className="font-medium text-gray-800">{product.name}</p>
                          <p className="text-xs text-gray-500">SKU: {product.sku}</p>
                        </div>
                      </div>
                    </td>
                    <td className="py-4 px-6">
                      <span className={`inline-block px-2 py-1 rounded-md text-xs font-medium ${product.categoryColor}`}>
                        {product.category}
                      </span>
                    </td>
                    <td className="py-4 px-6">
                      <div>
                        <p className="font-semibold text-gray-800">{product.price.toLocaleString()} EGP</p>
                        {product.originalPrice > product.price && (
                          <p className="text-xs text-gray-400 line-through">
                            {product.originalPrice.toLocaleString()} EGP
                          </p>
                        )}
                      </div>
                    </td>
                    <td className="py-4 px-6">
                      <span className={`font-semibold ${product.qty === 0 ? 'text-red-600' : product.qty <= 10 ? 'text-amber-600' : 'text-emerald-600'}`}>
                        {product.qty}
                      </span>
                    </td>
                    <td className="py-4 px-6">
                      <span className={`inline-flex items-center px-3 py-1 rounded-full text-xs font-medium ${statusColors[product.status]}`}>
                        {product.status}
                      </span>
                    </td>
                    <td className="py-4 px-6">
                      <div className="flex items-center gap-1">
                        <span className="text-gray-600">{product.sales}</span>
                        <span className="text-xs text-gray-400">sold</span>
                      </div>
                    </td>
                    <td className="py-4 px-6">
                      <div className="flex items-center gap-2">
                        <div className="flex items-center">
                          {renderStars(product.rating)}
                        </div>
                        <span className="text-sm text-gray-500">({product.reviews})</span>
                      </div>
                    </td>
                    <td className="py-4 px-6">
                      <div className="flex items-center gap-3">
                        <Link
                          to={`/products/${product.id}`}
                          className="text-gray-600 hover:text-primary"
                        >
                          <FiEye size={16} />
                        </Link>
                        <Link
                          to={`/products/edit/${product.id}`}
                          className="text-blue-600 hover:text-blue-800"
                        >
                          <FiEdit size={16} />
                        </Link>
                        <button className="text-red-600 hover:text-red-800">
                          <FiTrash2 size={16} />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* Pagination */}
      <div className="mt-8 flex items-center justify-between">
        <div className="text-sm text-gray-500">
          Showing {products.length} of 120 products
        </div>
        <div className="flex items-center gap-2">
          <button className="w-8 h-8 flex items-center justify-center border border-gray-300 rounded-lg hover:bg-gray-50">
            ←
          </button>
          <button className="w-8 h-8 flex items-center justify-center bg-primary text-white rounded-lg">1</button>
          <button className="w-8 h-8 flex items-center justify-center border border-gray-300 rounded-lg hover:bg-gray-50">2</button>
          <button className="w-8 h-8 flex items-center justify-center border border-gray-300 rounded-lg hover:bg-gray-50">3</button>
          <span className="px-2">...</span>
          <button className="w-8 h-8 flex items-center justify-center border border-gray-300 rounded-lg hover:bg-gray-50">12</button>
          <button className="w-8 h-8 flex items-center justify-center border border-gray-300 rounded-lg hover:bg-gray-50">
            →
          </button>
        </div>
      </div>

      {/* Empty State */}
      {products.length === 0 && (
        <div className="text-center py-12">
          <div className="w-20 h-20 bg-gradient-to-r from-blue-100 to-blue-50 rounded-full flex items-center justify-center mx-auto mb-4">
            <FiPackage size={32} className="text-blue-400" />
          </div>
          <h3 className="text-lg font-medium text-gray-800 mb-2">No products yet</h3>
          <p className="text-gray-500 mb-6">Start by adding your first product to the catalog</p>
          <Link 
            to="/products/add" 
            className="inline-flex items-center gap-2 bg-primary text-white font-semibold py-2.5 px-5 rounded-xl hover:bg-primary/90"
          >
            <FiPlus size={18} />
            Add Product
          </Link>
        </div>
      )}
    </div>
  );
}