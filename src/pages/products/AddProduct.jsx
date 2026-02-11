import { useState } from "react";
import { Link } from "react-router-dom";
import { FiArrowLeft, FiPackage, FiDollarSign, FiHash, FiTag, FiUpload, FiSave } from 'react-icons/fi';
import { FaImage } from 'react-icons/fa';

export default function AddProduct() {
  const [form, setForm] = useState({
    name: "",
    price: "",
    quantity: "",
    category: "",
    description: "",
    sku: "",
    images: [],
    status: "active"
  });

  const categories = ["Electronics", "Fashion", "Home & Living", "Beauty", "Sports"];

  const submit = (e) => {
    e.preventDefault();
    console.log(form);
  };

  return (
    <div className="max-w-4xl mx-auto">
      {/* Header */}
      <div className="mb-8">
        <Link 
          to="/products" 
          className="inline-flex items-center gap-2 text-gray-600 hover:text-primary mb-4"
        >
          <FiArrowLeft size={18} />
          Back to Products
        </Link>
        
        <h1 className="text-2xl font-bold text-gray-800">Add New Product</h1>
        <p className="text-gray-500 mt-1">Create a new product listing for your store</p>
      </div>

      <form onSubmit={submit}>
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Left Column - Product Info */}
          <div className="lg:col-span-2 space-y-6">
            {/* Basic Information */}
            <div className="bg-white rounded-xl border border-gray-100 shadow-lg p-6">
              <h3 className="text-lg font-bold text-gray-800 mb-4 flex items-center gap-2">
                <FiPackage size={20} className="text-primary" />
                Basic Information
              </h3>
              
              <div className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Product Name 
                  </label>
                  <div className="relative">
                    <FiPackage className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" size={18} />
                    <input
                      type="text"
                      value={form.name}
                      onChange={(e) => setForm({ ...form, name: e.target.value })}
                      className="w-full pl-10 pr-4 py-3 bg-gray-50 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent"
                      placeholder="e.g., iPhone 15 Pro Max"
                      required
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Price 
                    </label>
                    <div className="relative">
                      <FiDollarSign className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" size={18} />
                      <input
                        type="number"
                        value={form.price}
                        onChange={(e) => setForm({ ...form, price: e.target.value })}
                        className="w-full pl-10 pr-4 py-3 bg-gray-50 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent"
                        placeholder="0.00"
                        min="0"
                        step="0.01"
                        required
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Quantity *
                    </label>
                    <div className="relative">
                      <FiHash className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" size={18} />
                      <input
                        type="number"
                        value={form.quantity}
                        onChange={(e) => setForm({ ...form, quantity: e.target.value })}
                        className="w-full pl-10 pr-4 py-3 bg-gray-50 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent"
                        placeholder="0"
                        min="0"
                        required
                      />
                    </div>
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Category 
                  </label>
                  <select
                    value={form.category}
                    onChange={(e) => setForm({ ...form, category: e.target.value })}
                    className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent"
                    required
                  >
                    <option value="">Select Category</option>
                    {categories.map(cat => (
                      <option key={cat} value={cat}>{cat}</option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    SKU (Stock Keeping Unit)
                  </label>
                  <div className="relative">
                    <FiTag className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" size={18} />
                    <input
                      type="text"
                      value={form.sku}
                      onChange={(e) => setForm({ ...form, sku: e.target.value })}
                      className="w-full pl-10 pr-4 py-3 bg-gray-50 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent"
                      placeholder="PROD-001"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Description
                  </label>
                  <textarea
                    value={form.description}
                    onChange={(e) => setForm({ ...form, description: e.target.value })}
                    rows="5"
                    className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent"
                    placeholder="Describe your product in detail..."
                  />
                </div>
              </div>
            </div>

            {/* Images */}
            <div className="bg-white rounded-xl border border-gray-100 shadow-lg p-6">
              <h3 className="text-lg font-bold text-gray-800 mb-4 flex items-center gap-2">
                <FaImage size={20} className="text-primary" />
                Product Images
              </h3>
              
              <div className="border-2 border-dashed border-gray-300 rounded-xl p-8 text-center hover:border-primary transition-colors">
                <div className="w-16 h-16 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-4">
                  <FiUpload size={24} className="text-gray-400" />
                </div>
                <div className="mb-3">
                  <p className="text-gray-600 font-medium">Drop product images here, or <span className="text-primary cursor-pointer">browse</span></p>
                  <p className="text-gray-400 text-sm mt-1">Supports: JPG, PNG, SVG (Max 5MB each)</p>
                </div>
                <input
                  type="file"
                  accept="image/*"
                  multiple
                  onChange={(e) => setForm({ ...form, images: [...e.target.files] })}
                  className="hidden"
                  id="product-images"
                />
                <label 
                  htmlFor="product-images"
                  className="inline-block bg-gray-100 text-gray-700 font-medium py-2 px-4 rounded-lg hover:bg-gray-200 cursor-pointer"
                >
                  Choose Files
                </label>
              </div>

              {/* Image Preview */}
              {form.images.length > 0 && (
                <div className="mt-4 grid grid-cols-4 gap-4">
                  {Array.from(form.images).map((img, index) => (
                    <div key={index} className="relative">
                      <img 
                        src={URL.createObjectURL(img)} 
                        alt={`Preview ${index + 1}`}
                        className="w-full h-24 object-cover rounded-lg"
                      />
                      <button
                        type="button"
                        onClick={() => {
                          const newImages = [...form.images];
                          newImages.splice(index, 1);
                          setForm({ ...form, images: newImages });
                        }}
                        className="absolute -top-2 -right-2 w-6 h-6 bg-red-500 text-white rounded-full flex items-center justify-center text-xs"
                      >
                        ×
                      </button>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>

          {/* Right Column - Settings & Actions */}
          <div className="space-y-6">
            {/* Status */}
            <div className="bg-white rounded-xl border border-gray-100 shadow-lg p-6">
              <h3 className="text-lg font-bold text-gray-800 mb-4">Status</h3>
              
              <div className="space-y-3">
                <button
                  type="button"
                  onClick={() => setForm({ ...form, status: 'active' })}
                  className={`w-full py-3 px-4 rounded-xl border ${form.status === 'active' ? 'bg-emerald-50 border-emerald-200 text-emerald-700' : 'bg-gray-50 border-gray-200 text-gray-700'}`}
                >
                  <div className="flex items-center justify-center gap-2">
                    <div className={`w-2 h-2 rounded-full ${form.status === 'active' ? 'bg-emerald-500' : 'bg-gray-400'}`}></div>
                    Active
                  </div>
                </button>
                <button
                  type="button"
                  onClick={() => setForm({ ...form, status: 'draft' })}
                  className={`w-full py-3 px-4 rounded-xl border ${form.status === 'draft' ? 'bg-gray-100 border-gray-300 text-gray-700' : 'bg-gray-50 border-gray-200 text-gray-700'}`}
                >
                  <div className="flex items-center justify-center gap-2">
                    <div className={`w-2 h-2 rounded-full ${form.status === 'draft' ? 'bg-gray-500' : 'bg-gray-400'}`}></div>
                    Draft
                  </div>
                </button>
                <button
                  type="button"
                  onClick={() => setForm({ ...form, status: 'out_of_stock' })}
                  className={`w-full py-3 px-4 rounded-xl border ${form.status === 'out_of_stock' ? 'bg-amber-50 border-amber-200 text-amber-700' : 'bg-gray-50 border-gray-200 text-gray-700'}`}
                >
                  <div className="flex items-center justify-center gap-2">
                    <div className={`w-2 h-2 rounded-full ${form.status === 'out_of_stock' ? 'bg-amber-500' : 'bg-gray-400'}`}></div>
                    Out of Stock
                  </div>
                </button>
              </div>
            </div>

            {/* Pricing Summary */}
            <div className="bg-white rounded-xl border border-gray-100 shadow-lg p-6">
              <h3 className="text-lg font-bold text-gray-800 mb-4">Pricing Summary</h3>
              
              <div className="space-y-3">
                <div className="flex justify-between">
                  <span className="text-gray-600">Cost Price</span>
                  <span className="font-medium">{form.price ? `${parseFloat(form.price) * 0.7} EGP` : '0 EGP'}</span>
                </div>
                
                <div className="flex justify-between">
                  <span className="text-gray-600">Selling Price</span>
                  <span className="font-medium">{form.price ? `${form.price} EGP` : '0 EGP'}</span>
                </div>
                
                <div className="flex justify-between">
                  <span className="text-gray-600">Profit Margin</span>
                  <span className="font-medium text-emerald-600">30%</span>
                </div>
                
                <div className="border-t border-gray-200 pt-3 mt-3">
                  <div className="flex justify-between text-lg font-bold">
                    <span>Profit</span>
                    <span className="text-emerald-600">
                      {form.price ? `${parseFloat(form.price) * 0.3} EGP` : '0 EGP'}
                    </span>
                  </div>
                </div>
              </div>
            </div>

            {/* Actions */}
            <div className="bg-white rounded-xl border border-gray-100 shadow-lg p-6">
              <h3 className="text-lg font-bold text-gray-800 mb-4">Actions</h3>
              
              <div className="space-y-3">
                <button 
                  type="submit" 
                  className="w-full bg-gradient-to-r from-emerald-500 to-teal-600 text-white font-semibold py-3 px-4 rounded-xl hover:shadow-lg transition-all duration-300 flex items-center justify-center gap-2"
                >
                  <FiSave size={18} />
                  Save Product
                </button>
                
                <Link 
                  to="/products" 
                  className="block w-full py-3 px-4 border border-gray-300 text-gray-700 font-semibold rounded-xl hover:bg-gray-50 text-center"
                >
                  Cancel
                </Link>
                
                <button 
                  type="button"
                  className="w-full py-3 px-4 border border-gray-300 text-gray-700 font-semibold rounded-xl hover:bg-gray-50"
                >
                  Save as Draft
                </button>
              </div>
            </div>

            {/* Tips */}
            <div className="bg-blue-50 border border-blue-100 rounded-xl p-4">
              <p className="text-sm text-blue-800">
                 <strong>Tip:</strong> Add clear, high-quality images and detailed descriptions to increase sales.
              </p>
            </div>
          </div>
        </div>
      </form>
    </div>
  );
}