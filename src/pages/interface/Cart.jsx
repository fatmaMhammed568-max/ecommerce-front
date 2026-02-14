// CartIcon.jsx - أيقونة السلة للـ Navbar (متصلة بـ localStorage)
import { Link } from 'react-router-dom';
import { useState, useEffect } from 'react';

const CartIcon = () => {
  const [itemCount, setItemCount] = useState(0);

  // تحديث العدد عند تحميل الصفحة وعند أي تغيير في localStorage
  useEffect(() => {
    const updateCartCount = () => {
      const cart = JSON.parse(localStorage.getItem('cart') || '[]');
      const totalItems = cart.reduce((sum, item) => sum + (item.quantity || 1), 0);
      setItemCount(totalItems);
    };

    // تحديث أول مرة
    updateCartCount();

    // الاستماع لأي تغيير في localStorage
    window.addEventListener('storage', updateCartCount);
    
    // Custom event للتحديث عند الإضافة من نفس الصفحة
    window.addEventListener('cartUpdated', updateCartCount);

    return () => {
      window.removeEventListener('storage', updateCartCount);
      window.removeEventListener('cartUpdated', updateCartCount);
    };
  }, []);

  return (
    <Link to="/cart" className="relative group">
      <div className="p-2 hover:bg-gray-100 dark:hover:bg-gray-800 rounded-lg transition-all duration-300 group-hover:scale-110">
        <svg className="w-6 h-6 text-gray-700 dark:text-gray-300" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M2.25 3h1.386c.51 0 .955.343 1.087.835l.383 1.437M7.5 14.25a3 3 0 00-3 3h15.75m-12.75-3h11.218c1.121-2.3 2.1-4.684 2.924-7.138a60.114 60.114 0 00-16.536-1.84M7.5 14.25L5.106 5.272M6 20.25a.75.75 0 11-1.5 0 .75.75 0 011.5 0zm12.75 0a.75.75 0 11-1.5 0 .75.75 0 011.5 0z" />
        </svg>
      </div>
      {itemCount > 0 && (
        <span className="absolute -top-1 -right-1 w-5 h-5 bg-gradient-to-r from-indigo-600 to-purple-600 rounded-full flex items-center justify-center text-[10px] font-bold text-white shadow-lg animate-pulse">
          {itemCount}
        </span>
      )}
    </Link>
  );
};

export default CartIcon;