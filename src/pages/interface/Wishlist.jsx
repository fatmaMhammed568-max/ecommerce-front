// WishlistIcon.jsx - أيقونة المفضلات للـ Navbar (متصلة بـ localStorage)
import { Link } from 'react-router-dom';
import { useState, useEffect } from 'react';

const WishlistIcon = () => {
  const [itemCount, setItemCount] = useState(0);

  // تحديث العدد عند تحميل الصفحة وعند أي تغيير في localStorage
  useEffect(() => {
    const updateWishlistCount = () => {
      const wishlist = JSON.parse(localStorage.getItem('wishlist') || '[]');
      setItemCount(wishlist.length);
    };

    // تحديث أول مرة
    updateWishlistCount();

    // الاستماع لأي تغيير في localStorage
    window.addEventListener('storage', updateWishlistCount);
    
    // Custom event للتحديث عند الإضافة من نفس الصفحة
    window.addEventListener('wishlistUpdated', updateWishlistCount);

    return () => {
      window.removeEventListener('storage', updateWishlistCount);
      window.removeEventListener('wishlistUpdated', updateWishlistCount);
    };
  }, []);

  return (
    <Link to="/wishlist" className="relative group">
      <div className="p-2 hover:bg-gray-100 dark:hover:bg-gray-800 rounded-lg transition-all duration-300 group-hover:scale-110">
        <svg className="w-6 h-6 text-gray-700 dark:text-gray-300" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M21 8.25c0-2.485-2.099-4.5-4.688-4.5-1.935 0-3.597 1.126-4.312 2.733-.715-1.607-2.377-2.733-4.313-2.733C5.1 3.75 3 5.765 3 8.25c0 7.22 9 12 9 12s9-4.78 9-12z" />
        </svg>
      </div>
      {itemCount > 0 && (
        <span className="absolute -top-1 -right-1 w-5 h-5 bg-gradient-to-r from-pink-500 to-rose-500 rounded-full flex items-center justify-center text-[10px] font-bold text-white shadow-lg animate-pulse">
          {itemCount}
        </span>
      )}
    </Link>
  );
};

export default WishlistIcon;