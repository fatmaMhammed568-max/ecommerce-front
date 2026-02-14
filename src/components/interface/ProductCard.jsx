// ProductCard.jsx - إضافة أيقونة المفضلة للكارد
import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import toast from 'react-hot-toast';

// ========== أيقونات SVG حقيقية ==========
const Icons = {
  Star: ({ className = "w-5 h-5" }) => (
    <svg className={className} fill="currentColor" viewBox="0 0 20 20">
      <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
    </svg>
  ),
  Heart: ({ className = "w-5 h-5" }) => (
    <svg className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M21 8.25c0-2.485-2.099-4.5-4.688-4.5-1.935 0-3.597 1.126-4.312 2.733-.715-1.607-2.377-2.733-4.313-2.733C5.1 3.75 3 5.765 3 8.25c0 7.22 9 12 9 12s9-4.78 9-12z" />
    </svg>
  ),
  HeartSolid: ({ className = "w-5 h-5" }) => (
    <svg className={className} fill="currentColor" viewBox="0 0 24 24">
      <path d="M11.645 20.91l-.007-.003-.022-.012a15.247 15.247 0 01-.383-.218 25.18 25.18 0 01-4.244-3.17C4.688 15.36 2.25 12.174 2.25 8.25 2.25 5.322 4.714 3 7.688 3A5.5 5.5 0 0112 5.052 5.5 5.5 0 0116.313 3c2.973 0 5.437 2.322 5.437 5.25 0 3.925-2.438 7.111-4.739 9.256a25.175 25.175 0 01-4.244 3.17 15.247 15.247 0 01-.383.219l-.022.012-.007.004-.003.001a.752.752 0 01-.704 0l-.003-.001z" />
    </svg>
  ),
  ShoppingBag: ({ className = "w-5 h-5" }) => (
    <svg className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z" />
    </svg>
  )
};

const ProductCard = ({ product }) => {
  const navigate = useNavigate();
  const [isInWishlist, setIsInWishlist] = useState(false);

  // التحقق من حالة المفضلة عند تحميل الصفحة
  useEffect(() => {
    const wishlist = JSON.parse(localStorage.getItem('wishlist') || '[]');
    setIsInWishlist(wishlist.some(item => item.id === product.id));
  }, [product.id]);

  const toggleWishlist = (e) => {
    e.stopPropagation(); // منع التنقل عند الضغط على زر المفضلة
    
    const wishlist = JSON.parse(localStorage.getItem('wishlist') || '[]');
    
    if (isInWishlist) {
      // إزالة من المفضلة
      const updatedWishlist = wishlist.filter(item => item.id !== product.id);
      localStorage.setItem('wishlist', JSON.stringify(updatedWishlist));
      setIsInWishlist(false);
      toast.success('❤️ Removed from wishlist');
    } else {
      // إضافة إلى المفضلة
      wishlist.push({
        id: product.id,
        name: product.name,
        price: product.price,
        image: product.main_image,
        brand: product.brand,
        rating: product.rating,
        reviews: product.reviews,
        inStock: product.inStock
      });
      localStorage.setItem('wishlist', JSON.stringify(wishlist));
      setIsInWishlist(true);
      toast.success('❤️ Added to wishlist!');
    }
    
    // تحديث العداد في الـ Navbar
    window.dispatchEvent(new Event('wishlistUpdated'));
    window.dispatchEvent(new Event('storage'));
  };

  const addToCart = (e) => {
    e.stopPropagation(); // منع التنقل عند الضغط على زر السلة
    
    const cart = JSON.parse(localStorage.getItem('cart') || '[]');
    
    // التحقق مما إذا كان المنتج موجود بالفعل
    const existingItem = cart.find(item => item.id === product.id);
    
    if (existingItem) {
      // تحديث الكمية إذا كان المنتج موجود
      existingItem.quantity = (existingItem.quantity || 1) + 1;
    } else {
      // إضافة منتج جديد
      cart.push({
        id: product.id,
        name: product.name,
        price: product.price,
        image: product.main_image,
        brand: product.brand,
        quantity: 1
      });
    }
    
    localStorage.setItem('cart', JSON.stringify(cart));
    
    // تحديث العداد في الـ Navbar
    window.dispatchEvent(new Event('cartUpdated'));
    window.dispatchEvent(new Event('storage'));
    
    toast.success('✅ Added to cart successfully!');
  };

  return (
    <div 
      className="group relative bg-white dark:bg-gray-900 rounded-3xl shadow-lg hover:shadow-2xl transition-all duration-500 border border-gray-100 dark:border-gray-800 overflow-hidden h-full flex flex-col cursor-pointer"
      onClick={() => navigate(`/product/${product.id}`)}
    >
      {/* Image Container */}
      <div className="relative w-full pt-[100%]">
        <img
          src={product.main_image}
          alt={product.name}
          className="absolute inset-0 w-full h-full object-cover transform group-hover:scale-110 transition-transform duration-700"
        />
        
        {/* Badges */}
        {product.compare_price && (
          <div className="absolute top-4 left-4">
            <span className="px-3 py-1.5 bg-gradient-to-r from-red-500 to-pink-500 text-white text-xs font-bold rounded-full shadow-lg">
              -{Math.round((1 - product.price / product.compare_price) * 100)}%
            </span>
          </div>
        )}
        
        {!product.inStock && (
          <div className="absolute inset-0 bg-black/60 backdrop-blur-sm flex items-center justify-center">
            <span className="px-4 py-2 bg-white/90 text-gray-900 font-semibold rounded-xl">
              Out of Stock
            </span>
          </div>
        )}
        
        {/* Wishlist Button */}
        <button
          onClick={toggleWishlist}
          className="absolute top-4 right-4 w-10 h-10 bg-white/90 backdrop-blur-sm rounded-full flex items-center justify-center shadow-lg hover:bg-white transition-all duration-300 group/btn z-10"
        >
          {isInWishlist ? (
            <Icons.HeartSolid className="w-5 h-5 text-red-500" />
          ) : (
            <Icons.Heart className="w-5 h-5 text-gray-600 group-hover/btn:text-red-500 transition-colors" />
          )}
        </button>
      </div>

      {/* Content */}
      <div className="p-5 flex-1 flex flex-col">
        {/* Brand & Title */}
        <div className="mb-3">
          <p className="text-xs text-indigo-600 dark:text-indigo-400 font-semibold mb-1">
            {product.brand}
          </p>
          <h3 className="text-lg font-bold text-gray-900 dark:text-white line-clamp-2 min-h-[3.5rem] group-hover:text-indigo-600 dark:group-hover:text-indigo-400 transition-colors">
            {product.name}
          </h3>
        </div>

        {/* Description */}
        <p className="text-sm text-gray-600 dark:text-gray-400 mb-4 line-clamp-2 min-h-[2.5rem]">
          {product.description}
        </p>

        {/* Rating */}
        <div className="flex items-center gap-2 mb-4 min-h-[1.5rem]">
          <div className="flex items-center">
            {[...Array(5)].map((_, i) => (
              <Icons.Star
                key={i}
                className={`w-4 h-4 ${
                  i < Math.floor(product.rating)
                    ? 'text-yellow-400'
                    : 'text-gray-300 dark:text-gray-600'
                }`}
              />
            ))}
          </div>
          <span className="text-xs text-gray-500 dark:text-gray-400">
            ({product.reviews})
          </span>
        </div>

        {/* Price */}
        <div className="flex items-baseline gap-2 mb-4 min-h-[2rem]">
          <span className="text-2xl font-bold text-gray-900 dark:text-white">
            EGP {product.price.toLocaleString()}
          </span>
          {product.compare_price && (
            <span className="text-sm text-gray-400 line-through">
              EGP {product.compare_price.toLocaleString()}
            </span>
          )}
        </div>

        {/* Add to Cart Button */}
        <button
          onClick={addToCart}
          className="mt-auto w-full py-3 bg-gradient-to-r from-indigo-600 to-purple-600 text-white font-medium rounded-xl hover:from-indigo-700 hover:to-purple-700 transition-all duration-300 transform hover:scale-[1.02] shadow-lg hover:shadow-indigo-500/25 flex items-center justify-center gap-2"
        >
          <Icons.ShoppingBag />
          {product.inStock ? 'Add to Cart' : 'Notify Me'}
        </button>
      </div>
    </div>
  );
};

export default ProductCard;