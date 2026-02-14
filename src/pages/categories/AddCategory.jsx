import { useState } from "react";
import { Link } from "react-router-dom";
import { FiArrowLeft, FiFolder, FiUpload, FiSave } from 'react-icons/fi';

export default function AddCategory() {
  const [form, setForm] = useState({
    name: "",
    description: "",
    image: null,
    status: "active"
  });

  // ✅ إضافة نوع الحدث
  const submit = (e) => {
    e.preventDefault();
    console.log(form);
  };

  // ✅ دالة لرفع الصورة مع التحقق من null
  const handleImageChange = (e) => {
    const file = e.target.files?.[0] || null;
    setForm({ ...form, image: file });
  };

  return (
    <div className="max-w-2xl mx-auto">
      {/* Header */}
      <div className="mb-8">
        <Link 
          to="/categories" 
          className="inline-flex items-center gap-2 text-gray-600 hover:text-primary mb-4"
        >
          <FiArrowLeft size={18} />
          Back to Categories
        </Link>
        
        <h1 className="text-2xl font-bold text-gray-800">Add New Category</h1>
        <p className="text-gray-500 mt-1">Create a new product category</p>
      </div>

      {/* Form */}
      <div className="bg-white rounded-xl border border-gray-100 shadow-lg p-6">
        <form onSubmit={submit} className="space-y-6">
          {/* Category Name */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Category Name *
            </label>
            <div className="relative">
              <FiFolder className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" size={18} />
              <input
                type="text"
                value={form.name}
                onChange={(e) => setForm({ ...form, name: e.target.value })}
                className="w-full pl-10 pr-4 py-3 bg-gray-50 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent"
                placeholder="e.g., Electronics, Fashion, Home"
                required
              />
            </div>
          </div>

          {/* Description - ✅ تصحيح الـ rows */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Description
            </label>
            <textarea
              value={form.description}
              onChange={(e) => setForm({ ...form, description: e.target.value })}
              rows={4}  // ✅ من غير علامات تنصيص
              className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent"
              placeholder="Describe this category..."
            />
          </div>

          {/* Image Upload - ✅ استخدام الدالة الجديدة */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Category Image
            </label>
            <div className="border-2 border-dashed border-gray-300 rounded-xl p-8 text-center hover:border-primary transition-colors">
              <div className="w-12 h-12 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <FiUpload size={24} className="text-gray-400" />
              </div>
              <div className="mb-3">
                <p className="text-gray-600 font-medium">Drop your image here, or <span className="text-primary cursor-pointer">browse</span></p>
                <p className="text-gray-400 text-sm mt-1">Supports: JPG, PNG, SVG (Max 2MB)</p>
              </div>
              <input
                type="file"
                accept="image/*"
                onChange={handleImageChange}  // ✅ استخدام الدالة الجديدة
                className="hidden"
                id="category-image"
              />
              <label 
                htmlFor="category-image"
                className="inline-block bg-gray-100 text-gray-700 font-medium py-2 px-4 rounded-lg hover:bg-gray-200 cursor-pointer"
              >
                Choose File
              </label>
              {/* ✅ عرض اسم الملف بعد الاختيار */}
              {form.image && (
                <p className="mt-2 text-sm text-emerald-600">
                  Selected: {form.image.name}
                </p>
              )}
            </div>
          </div>

          {/* Status */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Status
            </label>
            <div className="grid grid-cols-2 gap-4">
              <button
                type="button"
                onClick={() => setForm({ ...form, status: 'active' })}
                className={`py-3 px-4 rounded-xl border ${form.status === 'active' ? 'bg-emerald-50 border-emerald-200 text-emerald-700' : 'bg-gray-50 border-gray-200 text-gray-700'}`}
              >
                <div className="flex items-center justify-center gap-2">
                  <div className={`w-2 h-2 rounded-full ${form.status === 'active' ? 'bg-emerald-500' : 'bg-gray-400'}`}></div>
                  Active
                </div>
              </button>
              <button
                type="button"
                onClick={() => setForm({ ...form, status: 'inactive' })}
                className={`py-3 px-4 rounded-xl border ${form.status === 'inactive' ? 'bg-gray-100 border-gray-300 text-gray-700' : 'bg-gray-50 border-gray-200 text-gray-700'}`}
              >
                <div className="flex items-center justify-center gap-2">
                  <div className={`w-2 h-2 rounded-full ${form.status === 'inactive' ? 'bg-gray-500' : 'bg-gray-400'}`}></div>
                  Inactive
                </div>
              </button>
            </div>
          </div>

          {/* Actions */}
          <div className="flex items-center gap-4 pt-6 border-t border-gray-200">
            <button 
              type="submit" 
              className="flex-1 bg-gradient-to-r from-emerald-500 to-teal-600 text-white font-semibold py-3 px-4 rounded-xl hover:shadow-lg transition-all duration-300 flex items-center justify-center gap-2"
            >
              <FiSave size={18} />
              Save Category
            </button>
            <Link 
              to="/categories" 
              className="flex-1 py-3 px-4 border border-gray-300 text-gray-700 font-semibold rounded-xl hover:bg-gray-50 text-center"
            >
              Cancel
            </Link>
          </div>
        </form>
      </div>

      {/* Tips */}
      <div className="mt-6 p-4 bg-blue-50 border border-blue-100 rounded-xl">
        <p className="text-sm text-blue-800">
           <strong>Tip:</strong> Use descriptive names for categories to help customers find products easily.
        </p>
      </div>
    </div>
  );
}