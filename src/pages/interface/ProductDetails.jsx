// ProductDetails.jsx - مع وظائف الإضافة للسلة والمفضلة
import { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import Navbar from '../../components/interface/Navbar';
import ProductCard from '../../components/interface/ProductCard';
import Footer from '../../components/interface/Footer';
import toast from 'react-hot-toast';

// ========== أيقونات SVG حقيقية ==========
const Icons = {
  Star: () => (
    <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20">
      <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
    </svg>
  ),
  StarOutline: () => (
    <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M11.48 3.499a.562.562 0 011.04 0l2.125 5.111a.563.563 0 00.475.345l5.518.442c.499.04.701.663.321.988l-4.204 3.602a.563.563 0 00-.182.557l1.285 5.385a.562.562 0 01-.84.61l-4.725-2.885a.563.563 0 00-.586 0L6.982 20.54a.562.562 0 01-.84-.61l1.285-5.386a.562.562 0 00-.182-.557l-4.204-3.602a.563.563 0 01.321-.988l5.518-.442a.563.563 0 00.475-.345L11.48 3.5z" />
    </svg>
  ),
  ShoppingBag: () => (
    <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z" />
    </svg>
  ),
  Heart: () => (
    <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M21 8.25c0-2.485-2.099-4.5-4.688-4.5-1.935 0-3.597 1.126-4.312 2.733-.715-1.607-2.377-2.733-4.313-2.733C5.1 3.75 3 5.765 3 8.25c0 7.22 9 12 9 12s9-4.78 9-12z" />
    </svg>
  ),
  HeartSolid: () => (
    <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
      <path d="M11.645 20.91l-.007-.003-.022-.012a15.247 15.247 0 01-.383-.218 25.18 25.18 0 01-4.244-3.17C4.688 15.36 2.25 12.174 2.25 8.25 2.25 5.322 4.714 3 7.688 3A5.5 5.5 0 0112 5.052 5.5 5.5 0 0116.313 3c2.973 0 5.437 2.322 5.437 5.25 0 3.925-2.438 7.111-4.739 9.256a25.175 25.175 0 01-4.244 3.17 15.247 15.247 0 01-.383.219l-.022.012-.007.004-.003.001a.752.752 0 01-.704 0l-.003-.001z" />
    </svg>
  ),
  Truck: () => (
    <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 17a2 2 0 11-4 0 2 2 0 014 0zM19 17a2 2 0 11-4 0 2 2 0 014 0z" />
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M13 16V6a1 1 0 00-1-1H4a1 1 0 00-1 1v10a1 1 0 001 1h1m8-1a1 1 0 01-1 1H9m4-1V8a1 1 0 011-1h2.586a1 1 0 01.707.293l3.414 3.414a1 1 0 01.293.707V16a1 1 0 01-1 1h-1m-6-1a1 1 0 001 1h1M5 17a2 2 0 104 0m-4 0a2 2 0 114 0m6 0a2 2 0 104 0m-4 0a2 2 0 114 0" />
    </svg>
  ),
  Shield: () => (
    <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 12.75L11.25 15 15 9.75m-3-7.036A11.959 11.959 0 013.598 6 11.99 11.99 0 003 9.749c0 5.592 3.824 10.29 9 11.623 5.176-1.332 9-6.03 9-11.622 0-1.31-.21-2.571-.598-3.751h-.152c-3.196 0-6.1-1.248-8.25-3.285z" />
    </svg>
  ),
  ArrowPath: () => (
    <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M16.023 9.348h4.992v-.001M2.985 19.644v-4.992m0 0h4.992m-4.993 0l3.181 3.183a8.25 8.25 0 0013.803-3.7M4.031 9.865a8.25 8.25 0 0113.803-3.7l3.181 3.182m0-4.991v4.99" />
    </svg>
  ),
  CheckCircle: () => (
    <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 12l2 2 4-5m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
    </svg>
  ),
  CheckCircleSolid: () => (
    <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20">
      <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
    </svg>
  ),
  ChevronRight: () => (
    <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 5l7 7-7 7" />
    </svg>
  ),
  Fire: () => (
    <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M17.657 18.657A8 8 0 016.343 7.343S7 9 9 10c0-2 .5-5 2.986-7C14 5 16.09 5.777 17.656 7.343A7.975 7.975 0 0120 13a7.975 7.975 0 01-2.343 5.657z" />
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9.879 16.121A3 3 0 1012.015 11L11 14H9c0 .768.293 1.536.879 2.121z" />
    </svg>
  ),
  Discount: () => (
    <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M7 7h.01M7 3h5c.512 0 1.024.195 1.414.586l5 5a2 2 0 010 2.828l-7 7a2 2 0 01-2.828 0l-5-5A1.994 1.994 0 013 12V7a4 4 0 014-4z" />
    </svg>
  ),
  Sparkles: () => (
    <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9.813 15.904L9 18.75l-.813-2.846a4.5 4.5 0 00-3.09-3.09L2.25 12l2.846-.813a4.5 4.5 0 003.09-3.09L9 5.25l.813 2.846a4.5 4.5 0 003.09 3.09L15.75 12l-2.846.813a4.5 4.5 0 00-3.09 3.09z" />
    </svg>
  ),
  XCircle: () => (
    <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M10 14l2-2m0 0l2-2m-2 2l-2-2m2 2l2 2m7-2a9 9 0 11-18 0 9 9 0 0118 0z" />
    </svg>
  )
};

const ProductDetails = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [selectedImage, setSelectedImage] = useState(0);
  const [selectedColor, setSelectedColor] = useState('black');
  const [selectedSize, setSelectedSize] = useState('m');
  const [quantity, setQuantity] = useState(1);
  const [activeTab, setActiveTab] = useState('description');
  const [isInWishlist, setIsInWishlist] = useState(false);

  // التحقق مما إذا كان المنتج في المفضلة عند تحميل الصفحة
  useEffect(() => {
    const wishlist = JSON.parse(localStorage.getItem('wishlist') || '[]');
    setIsInWishlist(wishlist.some(item => item.id === 1));
  }, []);

  const product = {
    id: 1,
    name: 'Sony WH-1000XM4',
    brand: 'Sony',
    price: 7200,
    compare_price: 8500,
    rating: 4.8,
    reviews: 234,
    description: 'Experience premium sound quality with our wireless headphones. Features active noise cancellation, 30-hour battery life, and comfortable over-ear design. The WH-1000XM4 takes your listening experience to the next level with advanced noise cancellation and smart listening technology.',
    features: [
      'Industry-leading noise cancellation',
      '30-hour battery life with quick charging',
      'Touch sensor controls for easy operation',
      'Speak-to-chat technology automatically reduces volume during conversations',
      'Wearing detection pauses playback when headphones are removed',
      'Multipoint connection allows pairing with two devices simultaneously',
      'Premium sound with LDAC and DSEE Extreme™'
    ],
    specifications: {
      'Model': 'WH-1000XM4',
      'Connectivity': 'Bluetooth 5.0',
      'Battery Life': '30 hours',
      'Weight': '254g',
      'Frequency Response': '4 Hz - 40,000 Hz',
      'Impedance': '47 Ohm',
      'Sensitivity': '105 dB'
    },
    images: [
      'https://images.unsplash.com/photo-1618366712010-f4ae9c647dcb?w=600',
      'https://images.unsplash.com/photo-1583394838336-acd977736f90?w=600',
      'https://images.unsplash.com/photo-1487215078519-e21cc028cb29?w=600',
      'https://images.unsplash.com/photo-1546435770-a3e426bf472b?w=600'
    ],
    colors: [
      { name: 'black', code: '#000000', image: 'https://images.unsplash.com/photo-1618366712010-f4ae9c647dcb?w=600' },
      { name: 'silver', code: '#C0C0C0', image: 'https://images.unsplash.com/photo-1583394838336-acd977736f90?w=600' },
      { name: 'blue', code: '#0000FF', image: 'https://images.unsplash.com/photo-1487215078519-e21cc028cb29?w=600' }
    ],
    sizes: ['s', 'm', 'l', 'xl'],
    inStock: true,
    sku: 'WH-1000XM4-BLK',
    category: 'Electronics',
    tags: ['Wireless', 'Noise Cancelling', 'Bluetooth', 'Headphones']
  };

  const relatedProducts = [
    {
      id: 2,
      name: 'Sony WH-CH720N',
      description: 'Wireless noise cancelling headphones, lightweight design',
      price: 3200,
      compare_price: 4000,
      main_image: 'https://images.unsplash.com/photo-1583394838336-acd977736f90?w=600',
      brand: 'Sony',
      rating: 4.6,
      reviews: 89,
      inStock: true
    },
    {
      id: 3,
      name: 'Bose QuietComfort 45',
      description: 'Acoustic noise cancelling, balanced sound',
      price: 8900,
      compare_price: 9900,
      main_image: 'https://images.unsplash.com/photo-1487215078519-e21cc028cb29?w=600',
      brand: 'Bose',
      rating: 4.9,
      reviews: 567,
      inStock: true
    },
    {
      id: 4,
      name: 'Apple AirPods Max',
      description: 'High-fidelity audio, computational audio',
      price: 18999,
      compare_price: 20999,
      main_image: 'https://images.unsplash.com/photo-1613040809024-b4ef7ba99bc3?w=600',
      brand: 'Apple',
      rating: 4.7,
      reviews: 432,
      inStock: false
    },
    {
      id: 5,
      name: 'Sennheiser Momentum 4',
      description: 'Superior sound quality, adaptive ANC',
      price: 9200,
      compare_price: 10500,
      main_image: 'https://images.unsplash.com/photo-1546435770-a3e426bf472b?w=600',
      brand: 'Sennheiser',
      rating: 4.8,
      reviews: 156,
      inStock: true
    }
  ];

  // دالة إضافة إلى السلة
  const addToCart = () => {
    const cart = JSON.parse(localStorage.getItem('cart') || '[]');
    
    // التحقق مما إذا كان المنتج موجود بالفعل
    const existingItem = cart.find(item => item.id === product.id);
    
    if (existingItem) {
      // تحديث الكمية إذا كان المنتج موجود
      existingItem.quantity += quantity;
    } else {
      // إضافة منتج جديد
      cart.push({
        id: product.id,
        name: product.name,
        price: product.price,
        image: product.images[0],
        brand: product.brand,
        quantity: quantity,
        selectedColor: selectedColor,
        selectedSize: selectedSize
      });
    }
    
    localStorage.setItem('cart', JSON.stringify(cart));
    toast.success('تمت إضافة المنتج إلى السلة!');
    
    // تحديث عدد السلة في الـ Navbar (إذا كان في listener)
    window.dispatchEvent(new Event('storage'));
  };

  // دالة إضافة إلى المفضلة
  const toggleWishlist = () => {
    const wishlist = JSON.parse(localStorage.getItem('wishlist') || '[]');
    
    if (isInWishlist) {
      // إزالة من المفضلة
      const updatedWishlist = wishlist.filter(item => item.id !== product.id);
      localStorage.setItem('wishlist', JSON.stringify(updatedWishlist));
      setIsInWishlist(false);
      toast.success('تمت إزالة المنتج من المفضلة!');
    } else {
      // إضافة إلى المفضلة
      wishlist.push({
        id: product.id,
        name: product.name,
        price: product.price,
        image: product.images[0],
        brand: product.brand,
        rating: product.rating,
        reviews: product.reviews,
        inStock: product.inStock
      });
      localStorage.setItem('wishlist', JSON.stringify(wishlist));
      setIsInWishlist(true);
      toast.success('تمت إضافة المنتج إلى المفضلة!');
    }
    
    window.dispatchEvent(new Event('storage'));
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-indigo-50/50 via-white to-purple-50/50 dark:from-gray-950 dark:via-gray-900 dark:to-indigo-950">
      <Navbar />
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        {/* Breadcrumb */}
        <nav className="flex flex-wrap items-center text-sm mb-8 p-4 bg-white/80 dark:bg-gray-900/80 backdrop-blur-xl rounded-2xl border border-gray-100 dark:border-gray-800">
          <button onClick={() => navigate('/')} className="text-gray-600 dark:text-gray-400 hover:text-indigo-600 dark:hover:text-indigo-400 transition">
            Home
          </button>
          <span className="mx-2 text-gray-400 dark:text-gray-600">/</span>
          <button onClick={() => navigate('/shop')} className="text-gray-600 dark:text-gray-400 hover:text-indigo-600 dark:hover:text-indigo-400 transition">
            Products
          </button>
          <span className="mx-2 text-gray-400 dark:text-gray-600">/</span>
          <button onClick={() => navigate(`/products?category=${product.category}`)} className="text-gray-600 dark:text-gray-400 hover:text-indigo-600 dark:hover:text-indigo-400 transition">
            {product.category}
          </button>
          <span className="mx-2 text-gray-400 dark:text-gray-600">/</span>
          <span className="text-indigo-600 dark:text-indigo-400 font-medium truncate">{product.name}</span>
        </nav>

        {/* Product Main Section */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          {/* Product Images */}
          <div>
            {/* Main Image */}
            <div className="relative group">
              <div className="absolute -inset-1 bg-gradient-to-r from-indigo-500 to-purple-500 rounded-3xl blur-xl opacity-20 group-hover:opacity-30 transition-opacity duration-700" />
              <div className="relative aspect-w-1 aspect-h-1 bg-gradient-to-br from-gray-100 to-gray-200 dark:from-gray-800 dark:to-gray-900 rounded-3xl overflow-hidden border border-gray-200 dark:border-gray-700 shadow-2xl">
                <img
                  src={product.images[selectedImage]}
                  alt={product.name}
                  className="w-full h-full object-cover transform group-hover:scale-110 transition-transform duration-700"
                />
                
                {/* Discount Badge */}
                {product.compare_price && (
                  <div className="absolute top-4 left-4 animate-bounce-slow">
                    <div className="bg-gradient-to-r from-yellow-400 to-orange-500 text-white px-4 py-2 rounded-full text-sm font-bold shadow-2xl flex items-center">
                      <Icons.Discount />
                      <span className="ml-1.5">
                        -{Math.round(((product.compare_price - product.price) / product.compare_price) * 100)}%
                      </span>
                    </div>
                  </div>
                )}
              </div>
            </div>
            
            {/* Thumbnail Gallery */}
            <div className="grid grid-cols-4 gap-4 mt-4">
              {product.images.map((image, index) => (
                <button
                  key={index}
                  onClick={() => setSelectedImage(index)}
                  className={`
                    group relative aspect-w-1 aspect-h-1 rounded-xl overflow-hidden border-2 transition-all duration-500
                    ${selectedImage === index 
                      ? 'border-indigo-600 ring-2 ring-indigo-600 ring-offset-2 dark:ring-offset-gray-900' 
                      : 'border-transparent hover:border-gray-300 dark:hover:border-gray-600'
                    }
                  `}
                >
                  <div className="absolute inset-0 bg-gradient-to-r from-indigo-500 to-purple-500 rounded-xl blur-lg opacity-0 group-hover:opacity-20 transition-opacity duration-500" />
                  <img 
                    src={image} 
                    alt={`${product.name} ${index + 1}`} 
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                  />
                </button>
              ))}
            </div>
          </div>

          {/* Product Info */}
          <div className="space-y-6">
            {/* Brand and SKU */}
            <div className="flex justify-between items-start">
              <div className="inline-flex items-center px-4 py-2 bg-gradient-to-r from-indigo-100 to-purple-100 dark:from-indigo-900/30 dark:to-purple-900/30 rounded-full text-indigo-700 dark:text-indigo-300 text-sm font-medium">
                <Icons.Fire />
                <span className="ml-2">{product.brand}</span>
              </div>
              <p className="text-xs text-gray-500 dark:text-gray-400 bg-gray-100 dark:bg-gray-800 px-3 py-1.5 rounded-full">
                SKU: {product.sku}
              </p>
            </div>
            
            {/* Product Name */}
            <h1 className="text-3xl lg:text-4xl font-black text-gray-900 dark:text-white">
              {product.name}
            </h1>
            
            {/* Rating */}
            <div className="flex items-center">
              <div className="flex items-center">
                {[...Array(5)].map((_, i) => (
                  i < Math.floor(product.rating) ? (
                    <Icons.Star key={i} />
                  ) : (
                    <Icons.StarOutline key={i} />
                  )
                ))}
              </div>
              <span className="ml-2 text-sm text-gray-600 dark:text-gray-400">
                {product.rating} out of 5 ({product.reviews} reviews)
              </span>
            </div>

            {/* Price */}
            <div className="flex items-baseline gap-4">
              <span className="text-4xl lg:text-5xl font-black bg-gradient-to-r from-indigo-600 to-purple-600 bg-clip-text text-transparent">
                EGP {product.price.toLocaleString()}
              </span>
              {product.compare_price && (
                <>
                  <span className="text-lg text-gray-400 line-through">
                    EGP {product.compare_price.toLocaleString()}
                  </span>
                  <span className="px-3 py-1.5 bg-gradient-to-r from-red-500 to-pink-500 text-white text-xs font-bold rounded-full shadow-lg">
                    Save {Math.round(((product.compare_price - product.price) / product.compare_price) * 100)}%
                  </span>
                </>
              )}
            </div>

            {/* Stock Status */}
            <div className="flex items-center">
              {product.inStock ? (
                <div className="flex items-center text-emerald-600 dark:text-emerald-400 bg-emerald-50 dark:bg-emerald-900/30 px-4 py-2 rounded-full">
                  <Icons.CheckCircleSolid />
                  <span className="ml-2 text-sm font-semibold">In Stock</span>
                </div>
              ) : (
                <div className="flex items-center text-rose-600 dark:text-rose-400 bg-rose-50 dark:bg-rose-900/30 px-4 py-2 rounded-full">
                  <Icons.XCircle />
                  <span className="ml-2 text-sm font-semibold">Out of Stock</span>
                </div>
              )}
            </div>

            {/* Color Variants */}
            {product.colors && (
              <div>
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-3">
                  Color: <span className="capitalize font-bold text-gray-900 dark:text-white ml-1">{selectedColor}</span>
                </label>
                <div className="flex space-x-3">
                  {product.colors.map((color) => (
                    <button
                      key={color.name}
                      onClick={() => setSelectedColor(color.name)}
                      className={`
                        group relative w-14 h-14 rounded-2xl border-2 flex items-center justify-center transition-all duration-500
                        ${selectedColor === color.name 
                          ? 'border-indigo-600 ring-2 ring-indigo-600 ring-offset-2 dark:ring-offset-gray-900' 
                          : 'border-gray-200 dark:border-gray-700 hover:border-gray-400 dark:hover:border-gray-500'
                        }
                      `}
                      style={{ backgroundColor: color.code }}
                      title={color.name}
                    >
                      <div className="absolute inset-0 bg-gradient-to-r from-indigo-500 to-purple-500 rounded-2xl blur-lg opacity-0 group-hover:opacity-30 transition-opacity duration-500" />
                      {selectedColor === color.name && (
                        <span className="w-2.5 h-2.5 bg-white rounded-full shadow-lg" />
                      )}
                    </button>
                  ))}
                </div>
              </div>
            )}

            {/* Size Variants */}
            {product.sizes && (
              <div>
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-3">
                  Size: <span className="uppercase font-bold text-gray-900 dark:text-white ml-1">{selectedSize}</span>
                </label>
                <div className="flex flex-wrap gap-2">
                  {product.sizes.map((size) => (
                    <button
                      key={size}
                      onClick={() => setSelectedSize(size)}
                      className={`
                        group relative min-w-[56px] h-14 px-5 rounded-2xl border-2 text-sm font-bold transition-all duration-500
                        ${selectedSize === size 
                          ? 'bg-gradient-to-r from-indigo-600 to-purple-600 text-white border-transparent shadow-lg shadow-indigo-500/25' 
                          : 'bg-white dark:bg-gray-900 text-gray-700 dark:text-gray-300 border-gray-200 dark:border-gray-700 hover:border-indigo-300 dark:hover:border-indigo-700 hover:shadow-lg'
                        }
                      `}
                    >
                      <div className="absolute inset-0 bg-gradient-to-r from-indigo-500 to-purple-500 rounded-2xl blur-lg opacity-0 group-hover:opacity-30 transition-opacity duration-500" />
                      <span className="relative">{size.toUpperCase()}</span>
                    </button>
                  ))}
                </div>
              </div>
            )}

            {/* Quantity */}
            <div>
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-3">Quantity</label>
              <div className="flex items-center">
                <button
                  onClick={() => setQuantity(Math.max(1, quantity - 1))}
                  className="group relative w-14 h-14 rounded-l-2xl border-2 border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-900 text-gray-600 dark:text-gray-400 hover:bg-gray-50 dark:hover:bg-gray-800 transition-all duration-500 hover:border-indigo-300 dark:hover:border-indigo-700 disabled:opacity-50 disabled:cursor-not-allowed"
                  disabled={!product.inStock}
                >
                  <span className="relative text-2xl font-bold group-hover:scale-110 transition-transform duration-500">−</span>
                </button>
                <input
                  type="number"
                  value={quantity}
                  onChange={(e) => setQuantity(Math.max(1, parseInt(e.target.value) || 1))}
                  className="w-20 h-14 border-t-2 border-b-2 border-gray-200 dark:border-gray-700 text-center text-lg font-bold text-gray-900 dark:text-white bg-white dark:bg-gray-900 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500"
                  min="1"
                  max="99"
                  disabled={!product.inStock}
                />
                <button
                  onClick={() => setQuantity(quantity + 1)}
                  className="group relative w-14 h-14 rounded-r-2xl border-2 border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-900 text-gray-600 dark:text-gray-400 hover:bg-gray-50 dark:hover:bg-gray-800 transition-all duration-500 hover:border-indigo-300 dark:hover:border-indigo-700 disabled:opacity-50 disabled:cursor-not-allowed"
                  disabled={!product.inStock}
                >
                  <span className="relative text-2xl font-bold group-hover:scale-110 transition-transform duration-500">+</span>
                </button>
              </div>
            </div>

            {/* Actions */}
            <div className="flex flex-col sm:flex-row space-y-3 sm:space-y-0 sm:space-x-4 pt-4">
              <button 
                onClick={addToCart}
                className={`
                  group relative flex-1 py-5 px-6 rounded-2xl font-bold transition-all duration-500 
                  flex items-center justify-center overflow-hidden
                  ${product.inStock 
                    ? 'bg-gradient-to-r from-indigo-600 to-purple-600 text-white shadow-xl hover:shadow-2xl hover:scale-105' 
                    : 'bg-gray-100 dark:bg-gray-800 text-gray-400 cursor-not-allowed'
                  }
                `}
                disabled={!product.inStock}
              >
                <span className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-700" />
                <Icons.ShoppingBag />
                <span className="ml-2">Add to Cart</span>
              </button>
              <button 
                onClick={toggleWishlist}
                className="group relative flex-1 py-5 px-6 rounded-2xl font-bold transition-all duration-500 flex items-center justify-center bg-white dark:bg-gray-900 text-gray-700 dark:text-gray-300 shadow-md hover:shadow-xl border-2 border-gray-200 dark:border-gray-700 hover:border-indigo-300 dark:hover:border-indigo-700 hover:scale-105 overflow-hidden"
              >
                <span className="absolute inset-0 bg-gradient-to-r from-indigo-500/10 to-purple-500/10 -translate-x-full group-hover:translate-x-full transition-transform duration-700" />
                {isInWishlist ? <Icons.HeartSolid className="text-red-500" /> : <Icons.Heart />}
                <span className="ml-2">{isInWishlist ? 'Remove from Wishlist' : 'Add to Wishlist'}</span>
              </button>
            </div>

            {/* Features Grid */}
            <div className="grid grid-cols-3 gap-4 p-6 bg-white/80 dark:bg-gray-900/80 backdrop-blur-xl rounded-2xl border border-gray-100 dark:border-gray-800">
              <div className="text-center group">
                <div className="inline-flex p-3 bg-gradient-to-br from-blue-500 to-cyan-500 rounded-xl text-white shadow-lg mb-2 transform group-hover:scale-110 transition-transform duration-500">
                  <Icons.Truck />
                </div>
                <p className="text-xs font-bold text-gray-900 dark:text-white">Free Shipping</p>
                <p className="text-xs text-gray-500 dark:text-gray-400">On orders EGP 1000+</p>
              </div>
              <div className="text-center group">
                <div className="inline-flex p-3 bg-gradient-to-br from-purple-500 to-pink-500 rounded-xl text-white shadow-lg mb-2 transform group-hover:scale-110 transition-transform duration-500">
                  <Icons.Shield />
                </div>
                <p className="text-xs font-bold text-gray-900 dark:text-white">2 Year Warranty</p>
                <p className="text-xs text-gray-500 dark:text-gray-400">Manufacturer</p>
              </div>
              <div className="text-center group">
                <div className="inline-flex p-3 bg-gradient-to-br from-green-500 to-emerald-500 rounded-xl text-white shadow-lg mb-2 transform group-hover:scale-110 transition-transform duration-500">
                  <Icons.ArrowPath />
                </div>
                <p className="text-xs font-bold text-gray-900 dark:text-white">30-Day Returns</p>
                <p className="text-xs text-gray-500 dark:text-gray-400">Money-back</p>
              </div>
            </div>

            {/* Tags */}
            <div className="flex flex-wrap gap-2">
              {product.tags.map((tag, index) => (
                <span key={index} className="px-4 py-2 bg-gray-100 dark:bg-gray-800 text-gray-600 dark:text-gray-400 text-xs rounded-full hover:bg-indigo-100 dark:hover:bg-indigo-900/30 hover:text-indigo-600 dark:hover:text-indigo-400 transition-colors duration-300">
                  #{tag}
                </span>
              ))}
            </div>
          </div>
        </div>

        {/* Product Details Tabs */}
        <div className="mt-16">
          <div className="bg-white/80 dark:bg-gray-900/80 backdrop-blur-xl rounded-3xl border border-gray-100 dark:border-gray-800 p-6">
            <nav className="flex flex-wrap -mb-px space-x-8 border-b border-gray-200 dark:border-gray-800">
              {['description', 'features', 'specifications', 'reviews', 'shipping'].map((tab) => (
                <button
                  key={tab}
                  onClick={() => setActiveTab(tab)}
                  className={`
                    py-4 px-1 border-b-2 font-medium text-sm capitalize whitespace-nowrap transition-all duration-300
                    ${activeTab === tab 
                      ? 'border-indigo-600 text-indigo-600 dark:text-indigo-400' 
                      : 'border-transparent text-gray-500 dark:text-gray-400 hover:text-gray-700 dark:hover:text-gray-300 hover:border-gray-300 dark:hover:border-gray-600'
                    }
                  `}
                >
                  {tab}
                </button>
              ))}
            </nav>
            
            <div className="py-8">
              {activeTab === 'description' && (
                <div className="prose prose-sm max-w-none">
                  <p className="text-gray-700 dark:text-gray-300 leading-relaxed text-lg mb-4">
                    {product.description}
                  </p>
                  <p className="text-gray-600 dark:text-gray-400 leading-relaxed">
                    The WH-1000XM4 builds on the success of its predecessor with smarter features and even better noise cancellation. 
                    Whether you're commuting, working, or relaxing, these headphones deliver an exceptional audio experience.
                  </p>
                </div>
              )}
              
              {activeTab === 'features' && (
                <ul className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {product.features.map((feature, index) => (
                    <li key={index} className="flex items-start text-gray-700 dark:text-gray-300 bg-gray-50 dark:bg-gray-800/50 p-4 rounded-xl">
                      <Icons.CheckCircleSolid />
                      <span className="ml-3 text-sm">{feature}</span>
                    </li>
                  ))}
                </ul>
              )}

              {activeTab === 'specifications' && (
                <div className="bg-gradient-to-br from-gray-50 to-white dark:from-gray-900/50 dark:to-gray-900/30 rounded-2xl p-6">
                  <dl className="divide-y divide-gray-200 dark:divide-gray-800">
                    {Object.entries(product.specifications).map(([key, value]) => (
                      <div key={key} className="grid grid-cols-3 gap-4 py-4">
                        <dt className="text-sm font-medium text-gray-500 dark:text-gray-400">{key}</dt>
                        <dd className="text-sm text-gray-900 dark:text-white col-span-2 font-semibold">{value}</dd>
                      </div>
                    ))}
                  </dl>
                </div>
              )}
              
              {activeTab === 'reviews' && (
                <div className="text-center py-12">
                  <div className="inline-flex p-4 bg-gradient-to-br from-indigo-100 to-purple-100 dark:from-indigo-900/30 dark:to-purple-900/30 rounded-3xl mb-6">
                    <Icons.Star />
                  </div>
                  <h3 className="text-2xl font-bold text-gray-900 dark:text-white mb-3">No reviews yet</h3>
                  <p className="text-gray-600 dark:text-gray-400 mb-6 max-w-md mx-auto">
                    Be the first to share your experience with this product
                  </p>
                  <button className="group relative inline-flex items-center px-8 py-4 bg-gradient-to-r from-indigo-600 to-purple-600 text-white rounded-xl font-bold hover:from-indigo-700 hover:to-purple-700 transition-all duration-500 shadow-xl hover:shadow-2xl hover:scale-105 overflow-hidden">
                    <span className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-700" />
                    Write a Review
                  </button>
                </div>
              )}
              
              {activeTab === 'shipping' && (
                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                  <div className="bg-gradient-to-br from-gray-50 to-white dark:from-gray-900/50 dark:to-gray-900/30 p-6 rounded-2xl">
                    <h4 className="text-lg font-bold text-gray-900 dark:text-white mb-4 flex items-center">
                      <Icons.Truck />
                      <span className="ml-2">Delivery Options</span>
                    </h4>
                    <div className="space-y-3">
                      <p className="text-emerald-600 dark:text-emerald-400 font-semibold">Free shipping on orders over EGP 1000</p>
                      <p className="text-gray-600 dark:text-gray-400">Standard delivery: 2-5 business days (EGP 50)</p>
                      <p className="text-gray-600 dark:text-gray-400">Express delivery: 1-2 business days (EGP 120)</p>
                    </div>
                  </div>
                  <div className="bg-gradient-to-br from-gray-50 to-white dark:from-gray-900/50 dark:to-gray-900/30 p-6 rounded-2xl">
                    <h4 className="text-lg font-bold text-gray-900 dark:text-white mb-4 flex items-center">
                      <Icons.ArrowPath />
                      <span className="ml-2">Returns Policy</span>
                    </h4>
                    <div className="space-y-3">
                      <p className="text-emerald-600 dark:text-emerald-400 font-semibold">30-day money-back guarantee</p>
                      <p className="text-gray-600 dark:text-gray-400">Items must be unused and in original packaging</p>
                    </div>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>

        {/* Related Products */}
        <div className="mt-16">
          <div className="flex items-center justify-between mb-8">
            <div>
              <div className="flex items-center gap-2 text-indigo-600 dark:text-indigo-400 font-semibold text-sm uppercase tracking-wider mb-2">
                <Icons.Sparkles />
                <span>You May Also Like</span>
              </div>
              <h2 className="text-3xl md:text-4xl font-bold text-gray-900 dark:text-white">
                Related Products
              </h2>
            </div>
            <button
              onClick={() => navigate('/shop')}
              className="group hidden sm:flex items-center px-6 py-3 bg-gradient-to-r from-indigo-50 to-purple-50 dark:from-indigo-950 dark:to-purple-950 rounded-2xl text-indigo-600 dark:text-indigo-400 font-semibold hover:from-indigo-100 hover:to-purple-100 transition-all duration-500 hover:translate-x-1"
            >
              View All
              <Icons.ChevronRight />
            </button>
          </div>
          
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {relatedProducts.map((product, index) => (
              <div
                key={product.id}
                className="animate-fade-in-up cursor-pointer"
                style={{ animationDelay: `${index * 100}ms` }}
                onClick={() => navigate(`/product/${product.id}`)}
              >
                <ProductCard product={product} />
              </div>
            ))}
          </div>
        </div>
      </div>

      <Footer />
    </div>
  );
};

export default ProductDetails;