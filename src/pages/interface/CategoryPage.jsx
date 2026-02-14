import { useParams } from 'react-router-dom';
import { useState } from 'react';
import Navbar from '../../components/interface/Navbar';
import ProductCard from '../../components/interface/ProductCard';
import Footer from '../../components/interface/Footer';
import { Link } from 'react-router-dom';
// ========== أيقونات SVG حقيقية ==========
const Icons = {
  Sparkles: () => (
    <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9.813 15.904L9 18.75l-.813-2.846a4.5 4.5 0 00-3.09-3.09L2.25 12l2.846-.813a4.5 4.5 0 003.09-3.09L9 5.25l.813 2.846a4.5 4.5 0 003.09 3.09L15.75 12l-2.846.813a4.5 4.5 0 00-3.09 3.09z" />
    </svg>
  ),
  Fire: () => (
    <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M17.657 18.657A8 8 0 016.343 7.343S7 9 9 10c0-2 .5-5 2.986-7C14 5 16.09 5.777 17.656 7.343A7.975 7.975 0 0120 13a7.975 7.975 0 01-2.343 5.657z" />
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9.879 16.121A3 3 0 1012.015 11L11 14H9c0 .768.293 1.536.879 2.121z" />
    </svg>
  ),
  ChevronRight: () => (
    <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 5l7 7-7 7" />
    </svg>
  ),
  Cube: () => (
    <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M20 7l-8-4-8 4m16 0l-8 4m8-4v10l-8 4m0-10L4 7m8 4v10M4 7v10l8 4" />
    </svg>
  ),
  Filter: () => (
    <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 3c2.755 0 5.455.232 8.083.678.533.09.917.556.917 1.096v1.044a2.25 2.25 0 01-.659 1.591l-5.432 5.432a2.25 2.25 0 00-.659 1.591v2.927a2.25 2.25 0 01-1.244 2.013L9.75 21v-6.568a2.25 2.25 0 00-.659-1.591L3.659 7.409A2.25 2.25 0 013 5.818V4.774c0-.54.384-1.006.917-1.096A48.32 48.32 0 0112 3z" />
    </svg>
  )
};

const CategoryPage = () => {
  const { category } = useParams();
  const [sortBy, setSortBy] = useState('popular');
  
  const categoryData = {
    
    electronics: {
      name: 'Electronics',
      description: 'Latest gadgets, laptops, smartphones, and accessories',
      image: 'https://images.unsplash.com/photo-1498049794561-7780e7231661?w=1200',
      productCount: 124,
      icon: '💻',
      gradient: 'from-blue-500 to-cyan-500',
      bgGradient: 'from-blue-50 to-cyan-50 dark:from-blue-950/30 dark:to-cyan-950/30',
      products: [
        {
          id: 1,
          name: 'MacBook Pro 14"',
          description: 'M3 chip, 16GB RAM, 512GB SSD',
          price: 45999,
          compare_price: 49999,
          main_image: 'https://images.unsplash.com/photo-1517336714731-489689fd1ca8?w=600',
          brand: 'Apple',
          rating: 4.8,
          reviews: 234,
          inStock: true
        },
        {
          id: 3,
          name: 'Sony WH-1000XM4',
          description: 'Wireless noise cancelling headphones',
          price: 7200,
          compare_price: 8500,
          main_image: 'https://images.unsplash.com/photo-1618366712010-f4ae9c647dcb?w=600',
          brand: 'Sony',
          rating: 4.9,
          reviews: 567,
          inStock: true
        },
        {
          id: 6,
          name: 'Samsung Galaxy S24',
          description: 'AI smartphone, 256GB, 5G',
          price: 32999,
          compare_price: 35999,
          main_image: 'https://images.unsplash.com/photo-1610945265064-0e34e5519bbf?w=600',
          brand: 'Samsung',
          rating: 4.6,
          reviews: 312,
          inStock: true
        }
      ]
    },
    fashion: {
      name: 'Fashion',
      description: 'Trendy clothing, shoes, and accessories',
      image: 'https://images.unsplash.com/photo-1445205170230-053b83016050?w=1200',
      productCount: 189,
      icon: '👗',
      gradient: 'from-purple-500 to-pink-500',
      bgGradient: 'from-purple-50 to-pink-50 dark:from-purple-950/30 dark:to-pink-950/30',
      products: [
        {
          id: 2,
          name: 'Nike Air Max 270',
          description: 'Men\'s running shoes, breathable mesh',
          price: 3200,
          compare_price: 3800,
          main_image: 'https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=600',
          brand: 'Nike',
          rating: 4.5,
          reviews: 189,
          inStock: true
        },
        {
          id: 4,
          name: 'Levi\'s 501 Jeans',
          description: 'Classic straight fit, dark wash',
          price: 1800,
          compare_price: 2200,
          main_image: 'https://images.unsplash.com/photo-1541099649105-f69ad21f3246?w=600',
          brand: 'Levi\'s',
          rating: 4.3,
          reviews: 98,
          inStock: false
        },
        {
          id: 7,
          name: 'Adidas Ultraboost',
          description: 'Men\'s running shoes, energy return',
          price: 2800,
          compare_price: 3200,
          main_image: 'https://images.unsplash.com/photo-1587563871167-1ee9c731aefb?w=600',
          brand: 'Adidas',
          rating: 4.4,
          reviews: 156,
          inStock: true
        }
      ]
    },
    'home-living': {
      name: 'Home & Living',
      description: 'Furniture, decor, kitchenware, and home essentials',
      image: 'https://images.unsplash.com/photo-1484101403633-562f891dc89a?w=1200',
      productCount: 156,
      icon: '🏠',
      gradient: 'from-green-500 to-emerald-500',
      bgGradient: 'from-green-50 to-emerald-50 dark:from-green-950/30 dark:to-emerald-950/30',
      products: [
        {
          id: 5,
          name: 'Dyson V15 Vacuum',
          description: 'Cordless stick vacuum, laser detection',
          price: 15999,
          compare_price: 18999,
          main_image: 'https://images.unsplash.com/photo-1558317374-067fb5f30001?w=600',
          brand: 'Dyson',
          rating: 4.7,
          reviews: 145,
          inStock: true
        },
        {
          id: 8,
          name: 'IKEA Lack Table',
          description: 'Coffee table, white',
          price: 450,
          compare_price: null,
          main_image: 'https://images.unsplash.com/photo-1530018607912-eff2daa1bac4?w=600',
          brand: 'IKEA',
          rating: 4.2,
          reviews: 67,
          inStock: true
        }
      ]
    }
  };

  const sortOptions = [
    { value: 'popular', label: 'Most Popular' },
    { value: 'price-low', label: 'Price: Low to High' },
    { value: 'price-high', label: 'Price: High to Low' },
    { value: 'rating', label: 'Highest Rated' },
    { value: 'newest', label: 'Newest First' }
  ];

  const data = categoryData[category] || {
    name: category?.charAt(0).toUpperCase() + category?.slice(1) || 'Category',
    description: 'Explore our collection',
    image: 'https://images.unsplash.com/photo-1472851294608-062f824d29cc?w=1200',
    gradient: 'from-indigo-500 to-purple-500',
    bgGradient: 'from-indigo-50 to-purple-50 dark:from-indigo-950/30 dark:to-purple-950/30',
    products: []
  };

  // Sort products
  const sortedProducts = [...data.products].sort((a, b) => {
    switch(sortBy) {
      case 'price-low':
        return a.price - b.price;
      case 'price-high':
        return b.price - a.price;
      case 'rating':
        return b.rating - a.rating;
      default:
        return 0;
    }
  });

  return (
    <div className="min-h-screen bg-gradient-to-br from-indigo-50/50 via-white to-purple-50/50 dark:from-gray-950 dark:via-gray-900 dark:to-indigo-950">
      <Navbar />
      
      {/* Hero Section - متطابق مع الهوم */}
      <div className="relative bg-gradient-to-br from-indigo-900 via-purple-900 to-pink-800 dark:from-gray-900 dark:via-indigo-950 dark:to-purple-950 overflow-hidden">
        <div className="absolute inset-0">
          <div className="absolute top-20 left-10 w-72 h-72 bg-indigo-500 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-pulse" />
          <div className="absolute top-40 right-10 w-72 h-72 bg-purple-500 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-pulse animation-delay-2000" />
          <div className="absolute bottom-20 left-1/2 w-72 h-72 bg-pink-500 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-pulse animation-delay-4000" />
          <div className="absolute inset-0 bg-[linear-gradient(to_right,#ffffff0d_1px,transparent_1px),linear-gradient(to_bottom,#ffffff0d_1px,transparent_1px)] bg-[size:40px_40px]" />
          
          {/* Floating Particles */}
          {[...Array(20)].map((_, i) => (
            <div
              key={i}
              className="absolute w-1 h-1 bg-white/30 rounded-full animate-float-particle"
              style={{
                top: `${Math.random() * 100}%`,
                left: `${Math.random() * 100}%`,
                animationDelay: `${Math.random() * 5}s`,
                animationDuration: `${Math.random() * 10 + 10}s`
              }}
            />
          ))}
        </div>
        
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24 md:py-32">
          <div className="text-center">
            {/* Badge */}
            <div className="inline-flex items-center bg-white/10 backdrop-blur-xl px-5 py-2.5 rounded-full border border-white/20 shadow-2xl mb-6 hover:border-white/30 transition-all duration-500 group">
              <span className="relative flex h-2.5 w-2.5">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-green-400 opacity-75" />
                <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-green-500" />
              </span>
              <span className="ml-2 text-sm font-medium text-white/90 group-hover:text-white transition-colors">
                {data.name}
              </span>
              <span className="ml-2">
                <Icons.ChevronRight />
              </span>
            </div>
            
            {/* Title */}
            <h1 className="text-5xl md:text-6xl lg:text-7xl font-black text-white mb-6">
              {data.name}{' '}
              <span className="bg-gradient-to-r from-yellow-300 via-pink-300 to-purple-300 bg-clip-text text-transparent">
                Collection
              </span>
            </h1>
            
            {/* Description */}
            <p className="text-xl md:text-2xl text-white max-w-3xl mx-auto leading-relaxed">
              {data.description}
            </p>

            {/* Stats */}
            <div className="flex justify-center gap-8 mt-12">
              <div className="text-center">
                <div className="text-3xl md:text-4xl font-black bg-gradient-to-r from-yellow-300 via-pink-300 to-purple-300 bg-clip-text text-transparent">
                  {data.productCount}+
                </div>
                <div className="text-sm text-indigo-200">Products</div>
              </div>
              <div className="w-px h-10 bg-white/20" />
              <div className="text-center">
                <div className="text-3xl md:text-4xl font-black bg-gradient-to-r from-yellow-300 via-pink-300 to-purple-300 bg-clip-text text-transparent">
                  {data.products.filter(p => p.inStock).length}
                </div>
                <div className="text-sm text-indigo-200">In Stock</div>
              </div>
              <div className="w-px h-10 bg-white/20" />
              <div className="text-center">
                <div className="text-3xl md:text-4xl font-black bg-gradient-to-r from-yellow-300 via-pink-300 to-purple-300 bg-clip-text text-transparent">
                  ⭐ {data.products.length > 0 ? (data.products.reduce((acc, p) => acc + p.rating, 0) / data.products.length).toFixed(1) : '0.0'}
                </div>
                <div className="text-sm text-indigo-200">Avg Rating</div>
              </div>
            </div>
          </div>
        </div>

        {/* Scroll Indicator */}
        <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2">
          <div className="flex flex-col items-center space-y-2">
            <span className="text-white/50 text-xs tracking-widest uppercase">Scroll</span>
            <div className="w-6 h-10 border-2 border-white/30 rounded-full flex justify-center">
              <div className="w-1.5 h-1.5 bg-white rounded-full mt-2 animate-scroll" />
            </div>
          </div>
        </div>
      </div>

      {/* Products Section */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        {/* Header with Sort */}
        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center mb-10">
          <div className="flex items-center gap-3 mb-4 sm:mb-0">
            <div className={`inline-flex p-3 bg-gradient-to-br ${data.gradient} rounded-xl text-white shadow-lg`}>
              <Icons.Cube />
            </div>
            <div>
              <h2 className="text-2xl md:text-3xl font-bold text-gray-900 dark:text-white">
                {data.name} Products
              </h2>
              <p className="text-sm text-gray-600 dark:text-gray-400 mt-1">
                <span className="font-semibold text-indigo-600 dark:text-indigo-400">{sortedProducts.length}</span> items available
              </p>
            </div>
          </div>
          
          {/* Sort Dropdown */}
          <div className="relative">
            <select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value)}
              className="appearance-none w-56 bg-white/80 dark:bg-gray-900/80 backdrop-blur-xl border border-gray-200 dark:border-gray-700 rounded-2xl px-5 py-3.5 pr-12 text-sm font-medium text-gray-700 dark:text-gray-300 focus:outline-none focus:ring-2 focus:ring-indigo-500 transition-all cursor-pointer hover:border-indigo-300 dark:hover:border-indigo-700"
            >
              {sortOptions.map((option) => (
                <option key={option.value} value={option.value}>
                  {option.label}
                </option>
              ))}
            </select>
            <div className="absolute right-4 top-1/2 transform -translate-y-1/2 pointer-events-none">
              <Icons.ChevronRight />
            </div>
          </div>
        </div>

        {/* Products Grid */}
        {sortedProducts.length > 0 ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6 auto-rows-fr">
            {sortedProducts.map((product, index) => (
              <div
                key={product.id}
                className="animate-fade-in-up h-full"
                style={{ animationDelay: `${index * 50}ms` }}
              >
                <ProductCard product={product} />
              </div>
            ))}
          </div>
        ) : (
          <div className="text-center py-20 px-6 bg-white/80 dark:bg-gray-900/80 backdrop-blur-xl rounded-3xl border-2 border-dashed border-gray-200 dark:border-gray-700">
            <div className="inline-flex p-4 bg-gradient-to-br from-indigo-100 to-purple-100 dark:from-indigo-900/30 dark:to-purple-900/30 rounded-3xl mb-4">
              <Icons.Filter />
            </div>
            <h3 className="text-2xl font-bold text-gray-900 dark:text-white mb-2">No products found</h3>
            <p className="text-gray-600 dark:text-gray-400 max-w-md mx-auto">
              We couldn't find any products in this category. Check back soon for new arrivals!
            </p>
          </div>
        )}
      </div>

      <Footer />
    </div>
  );
};

export default CategoryPage;