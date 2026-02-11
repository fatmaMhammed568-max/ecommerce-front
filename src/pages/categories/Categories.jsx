import { Link } from "react-router-dom";
import { FiPlus, FiEdit, FiTrash2, FiFolder, FiGrid } from 'react-icons/fi';
import { FaMobileAlt, FaLaptop, FaHeadphones } from 'react-icons/fa';

export default function Categories() {
  const categories = [
    { id: 1, name: "Mobiles", icon: <FaMobileAlt className="text-blue-500" />, products: 42, color: "bg-blue-50 border-blue-100" },
    { id: 2, name: "Laptops", icon: <FaLaptop className="text-purple-500" />, products: 28, color: "bg-purple-50 border-purple-100" },
    { id: 3, name: "Accessories", icon: <FaHeadphones className="text-green-500" />, products: 35, color: "bg-green-50 border-green-100" },
    { id: 4, name: "Fashion", icon: <FiGrid className="text-pink-500" />, products: 56, color: "bg-pink-50 border-pink-100" },
    { id: 5, name: "Home & Living", icon: <FiFolder className="text-orange-500" />, products: 24, color: "bg-orange-50 border-orange-100" },
    { id: 6, name: "Beauty", icon: <FiFolder className="text-red-500" />, products: 31, color: "bg-red-50 border-red-100" },
  ];

  return (
    <div>
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between mb-8">
        <div>
          <h1 className="text-2xl font-bold text-gray-800">Categories</h1>
          <p className="text-gray-500 mt-1">Manage your product categories</p>
        </div>
        
        <Link 
          to="/categories/add" 
          className="inline-flex items-center gap-2 bg-gradient-to-r from-primary to-purple-600 text-white font-semibold py-2.5 px-5 rounded-xl hover:shadow-lg transition-all duration-300 mt-4 md:mt-0"
        >
          <FiPlus size={18} />
          Add Category
        </Link>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-8">
        <div className="bg-white p-5 rounded-xl border border-gray-100 shadow-sm">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-500">Total Categories</p>
              <h3 className="text-2xl font-bold text-gray-800 mt-1">8</h3>
            </div>
            <div className="p-3 bg-blue-50 rounded-lg">
              <FiFolder size={24} className="text-blue-600" />
            </div>
          </div>
        </div>

        <div className="bg-white p-5 rounded-xl border border-gray-100 shadow-sm">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-500">Total Products</p>
              <h3 className="text-2xl font-bold text-gray-800 mt-1">192</h3>
            </div>
            <div className="p-3 bg-green-50 rounded-lg">
              <FiGrid size={24} className="text-green-600" />
            </div>
          </div>
        </div>

        <div className="bg-white p-5 rounded-xl border border-gray-100 shadow-sm">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-500">Active Categories</p>
              <h3 className="text-2xl font-bold text-gray-800 mt-1">7</h3>
            </div>
            <div className="p-3 bg-emerald-50 rounded-lg">
              <FiFolder size={24} className="text-emerald-600" />
            </div>
          </div>
        </div>

        <div className="bg-white p-5 rounded-xl border border-gray-100 shadow-sm">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-500">Empty Categories</p>
              <h3 className="text-2xl font-bold text-gray-800 mt-1">1</h3>
            </div>
            <div className="p-3 bg-amber-50 rounded-lg">
              <FiFolder size={24} className="text-amber-600" />
            </div>
          </div>
        </div>
      </div>

      {/* Categories Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {categories.map(category => (
          <div 
            key={category.id} 
            className={`${category.color} border rounded-xl p-6 hover:shadow-md transition-all duration-300`}
          >
            <div className="flex items-start justify-between mb-4">
              <div className="flex items-center gap-3">
                <div className="p-3 bg-white rounded-lg shadow-sm">
                  {category.icon}
                </div>
                <div>
                  <h3 className="font-bold text-gray-800">{category.name}</h3>
                  <p className="text-sm text-gray-500 mt-1">{category.products} products</p>
                </div>
              </div>
              <span className="bg-white text-xs font-medium px-2 py-1 rounded-full">
                Active
              </span>
            </div>

            <div className="flex items-center justify-between mt-6 pt-5 border-t border-gray-200">
              <div className="flex gap-2">
                <Link 
                  to={`/categories/edit/${category.id}`}
                  className="inline-flex items-center gap-1 text-sm text-blue-600 hover:text-blue-800 font-medium"
                >
                  <FiEdit size={14} />
                  Edit
                </Link>
                <button className="inline-flex items-center gap-1 text-sm text-red-600 hover:text-red-800 font-medium ml-4">
                  <FiTrash2 size={14} />
                  Delete
                </button>
              </div>
              
              <Link 
                to={`/products?category=${category.id}`}
                className="text-sm text-gray-600 hover:text-primary font-medium"
              >
                View Products →
              </Link>
            </div>
          </div>
        ))}
      </div>

      {/* Empty State */}
      {categories.length === 0 && (
        <div className="text-center py-12">
          <div className="w-20 h-20 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-4">
            <FiFolder size={32} className="text-gray-400" />
          </div>
          <h3 className="text-lg font-medium text-gray-800 mb-2">No categories yet</h3>
          <p className="text-gray-500 mb-6">Start by adding your first product category</p>
          <Link 
            to="/categories/add" 
            className="inline-flex items-center gap-2 bg-primary text-white font-semibold py-2.5 px-5 rounded-xl hover:bg-primary/90"
          >
            <FiPlus size={18} />
            Add Category
          </Link>
        </div>
      )}
    </div>
  );
}