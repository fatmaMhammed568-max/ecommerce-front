import { useState } from "react";
import { Link, useParams } from "react-router-dom";
import { FiArrowLeft, FiFolder, FiUpload, FiSave, FiTrash2 } from 'react-icons/fi';

export default function EditCategory() {
  const { id } = useParams();
  const [form, setForm] = useState({
    name: "Electronics",
    description: "All electronic devices including phones, laptops, and accessories",
    status: "active",
    image: null
  });

  const submit = (e) => {
    e.preventDefault();
    console.log(form);
  };

  const deleteCategory = () => {
    if (window.confirm("Are you sure you want to delete this category?")) {
      console.log("Delete category", id);
    }
  };

  return (
    <div className="max-w-2xl mx-auto">
      {/* Header */}
      <div className="flex items-center justify-between mb-8">
        <div>
          <Link 
            to="/categories" 
            className="inline-flex items-center gap-2 text-gray-600 hover:text-primary mb-2"
          >
            <FiArrowLeft size={18} />
            Back to Categories
          </Link>
          <h1 className="text-2xl font-bold text-gray-800">Edit Category</h1>
          <p className="text-gray-500 mt-1">Category ID: {id}</p>
        </div>
        
        <button
          onClick={deleteCategory}
          className="inline-flex items-center gap-2 bg-red-50 text-red-600 font-semibold py-2.5 px-4 rounded-xl hover:bg-red-100 transition-colors"
        >
          <FiTrash2 size={18} />
          Delete
        </button>
      </div>

      {/* Form - نفس AddCategory بس مع بيانات */}
      <div className="bg-white rounded-xl border border-gray-100 shadow-lg p-6">
        {/* ... نفس Form الـAddCategory مع بيانات مملوءة ... */}
      </div>
    </div>
  );
}