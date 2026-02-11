import { useState } from "react";
import { Link, useParams } from "react-router-dom";
import { FiArrowLeft, FiPackage, FiDollarSign, FiHash, FiTag, FiUpload, FiSave, FiTrash2 } from 'react-icons/fi';
import { FaImage } from 'react-icons/fa';

export default function EditProduct() {
  const { id } = useParams();
  
  const [form, setForm] = useState({
    name: "iPhone 15 Pro Max",
    price: "30000",
    quantity: "15",
    category: "Electronics",
    description: "The latest iPhone with advanced camera system and A17 Pro chip.",
    sku: "IPH15-PRO-MAX",
    status: "active",
    images: []
  });

  const categories = ["Electronics", "Fashion", "Home & Living", "Beauty", "Sports"];

  const submit = (e) => {
    e.preventDefault();
    console.log("Update product:", form);
  };

  const deleteProduct = () => {
    if (window.confirm("Are you sure you want to delete this product? This action cannot be undone.")) {
      console.log("Delete product:", id);
    }
  };

  return (
    <div className="max-w-4xl mx-auto">
      {/* Header */}
      <div className="flex items-center justify-between mb-8">
        <div>
          <Link 
            to="/products" 
            className="inline-flex items-center gap-2 text-gray-600 hover:text-primary mb-2"
          >
            <FiArrowLeft size={18} />
            Back to Products
          </Link>
          <h1 className="text-2xl font-bold text-gray-800">Edit Product</h1>
          <p className="text-gray-500 mt-1">Product ID: {id} | SKU: {form.sku}</p>
        </div>
        
        <button
          onClick={deleteProduct}
          className="inline-flex items-center gap-2 bg-red-50 text-red-600 font-semibold py-2.5 px-4 rounded-xl hover:bg-red-100 transition-colors"
        >
          <FiTrash2 size={18} />
          Delete Product
        </button>
      </div>

      {/* نفس Form الـAddProduct مع البيانات المملوءة */}
      <div className="bg-white rounded-xl border border-gray-100 shadow-lg p-6 mb-6">
        <p className="text-sm text-gray-500 mb-4">
          Last updated: February 10, 2024 • Created: January 15, 2024
        </p>
        
        {/* ... نفس Form الـAddProduct هنا ... */}
      </div>
    </div>
  );
}