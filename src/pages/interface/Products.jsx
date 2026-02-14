// Products.jsx - مع إضافة الحجز للكورسات
import { useState, useMemo } from 'react';
import { useNavigate } from 'react-router-dom';
import Navbar from '../../components/interface/Navbar';
import ProductCard from '../../components/interface/ProductCard';
import Footer from '../../components/interface/Footer';
import { 
  AdjustmentsHorizontalIcon, 
  XMarkIcon,
  ChevronDownIcon,
  FunnelIcon,
  ArrowPathIcon,
  MagnifyingGlassIcon,
  AcademicCapIcon,
  CalendarIcon,
  UserGroupIcon,
  ClockIcon
} from '@heroicons/react/24/outline';

// ========== بيانات المنتجات العادية ==========
const mockProducts = [
  {
    id: 1,
    name: 'MacBook Pro 14"',
    description: 'M3 chip, 16GB RAM, 512GB SSD',
    price: 45999,
    compare_price: 49999,
    main_image: 'https://images.unsplash.com/photo-1517336714731-489689fd1ca8?w=600',
    category: 'Electronics',
    brand: 'Apple',
    rating: 4.8,
    reviews: 234,
    inStock: true,
    type: 'product'
  },
  {
    id: 2,
    name: 'Nike Air Max 270',
    description: 'Men\'s running shoes, breathable mesh',
    price: 3200,
    compare_price: 3800,
    main_image: 'https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=600',
    category: 'Fashion',
    brand: 'Nike',
    rating: 4.5,
    reviews: 189,
    inStock: true,
    type: 'product'
  },
  {
    id: 3,
    name: 'Sony WH-1000XM4',
    description: 'Wireless noise cancelling headphones',
    price: 7200,
    compare_price: 8500,
    main_image: 'https://images.unsplash.com/photo-1618366712010-f4ae9c647dcb?w=600',
    category: 'Electronics',
    brand: 'Sony',
    rating: 4.9,
    reviews: 567,
    inStock: true,
    type: 'product'
  },
  {
    id: 4,
    name: 'Levi\'s 501 Jeans',
    description: 'Classic straight fit, dark wash',
    price: 1800,
    compare_price: 2200,
    main_image: 'https://images.unsplash.com/photo-1541099649105-f69ad21f3246?w=600',
    category: 'Fashion',
    brand: 'Levi\'s',
    rating: 4.3,
    reviews: 98,
    inStock: false,
    type: 'product'
  },
  {
    id: 5,
    name: 'Dyson V15 Vacuum',
    description: 'Cordless stick vacuum, laser detection',
    price: 15999,
    compare_price: 18999,
    main_image: 'https://images.unsplash.com/photo-1558317374-067fb5f30001?w=600',
    category: 'Home & Living',
    brand: 'Dyson',
    rating: 4.7,
    reviews: 145,
    inStock: true,
    type: 'product'
  },
  {
    id: 6,
    name: 'Samsung Galaxy S24',
    description: 'AI smartphone, 256GB, 5G',
    price: 32999,
    compare_price: 35999,
    main_image: 'https://images.unsplash.com/photo-1610945265064-0e34e5519bbf?w=600',
    category: 'Electronics',
    brand: 'Samsung',
    rating: 4.6,
    reviews: 312,
    inStock: true,
    type: 'product'
  },
  {
    id: 7,
    name: 'Adidas Ultraboost',
    description: 'Men\'s running shoes, energy return',
    price: 2800,
    compare_price: 3200,
    main_image: 'https://images.unsplash.com/photo-1587563871167-1ee9c731aefb?w=600',
    category: 'Sports',
    brand: 'Adidas',
    rating: 4.4,
    reviews: 156,
    inStock: true,
    type: 'product'
  },
  {
    id: 8,
    name: 'IKEA Lack Table',
    description: 'Coffee table, white',
    price: 450,
    compare_price: null,
    main_image: 'https://images.unsplash.com/photo-1530018607912-eff2daa1bac4?w=600',
    category: 'Home & Living',
    brand: 'IKEA',
    rating: 4.2,
    reviews: 67,
    inStock: true,
    type: 'product'
  }
];

// ========== بيانات الكورسات ==========
const courses = [
  {
    id: 101,
    name: 'Web Development Bootcamp',
    description: 'Learn HTML, CSS, JavaScript, React, and Node.js',
    price: 2000,
    main_image: 'https://images.unsplash.com/photo-1516321318423-f06f85e504b3?w=600',
    category: 'Courses',
    instructor: 'John Doe',
    duration: '12 weeks',
    level: 'Beginner',
    students: 1234,
    rating: 4.8,
    reviews: 234,
    inStock: true,
    type: 'course',
    slug: 'web-development'
  },
  {
    id: 102,
    name: 'React.js Masterclass',
    description: 'Master React.js with hooks, context, and Redux',
    price: 1500,
    main_image: 'https://images.unsplash.com/photo-1633356122544-f134324a6cee?w=600',
    category: 'Courses',
    instructor: 'Jane Smith',
    duration: '8 weeks',
    level: 'Intermediate',
    students: 892,
    rating: 4.9,
    reviews: 156,
    inStock: true,
    type: 'course',
    slug: 'react-course'
  },
  {
    id: 103,
    name: 'Node.js Backend Development',
    description: 'Build scalable backend applications with Node.js',
    price: 1800,
    main_image: 'https://images.unsplash.com/photo-1627398242454-45a1465c2479?w=600',
    category: 'Courses',
    instructor: 'Mike Johnson',
    duration: '10 weeks',
    level: 'Intermediate',
    students: 567,
    rating: 4.7,
    reviews: 98,
    inStock: true,
    type: 'course',
    slug: 'nodejs-course'
  },
  {
    id: 104,
    name: 'Python for Beginners',
    description: 'Learn Python programming from scratch',
    price: 1200,
    main_image: 'https://images.unsplash.com/photo-1526379095098-d400fd0bf935?w=600',
    category: 'Courses',
    instructor: 'Sarah Wilson',
    duration: '6 weeks',
    level: 'Beginner',
    students: 2345,
    rating: 4.6,
    reviews: 312,
    inStock: true,
    type: 'course',
    slug: 'python-course'
  }
];

// دمج المنتجات والكورسات
const allItems = [...mockProducts, ...courses];

const Products = () => {
  const navigate = useNavigate();
  const [showFilters, setShowFilters] = useState(false);
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [selectedType, setSelectedType] = useState('all'); // 'all', 'products', 'courses'
  const [priceRange, setPriceRange] = useState([0, 50000]);
  const [selectedBrands, setSelectedBrands] = useState([]);
  const [sortBy, setSortBy] = useState('popular');
  const [searchQuery, setSearchQuery] = useState('');

  const products = allItems;

  const categories = ['all', ...new Set(products.map(p => p.category))];
  const brands = [...new Set(products.filter(p => p.type === 'product').map(p => p.brand))];

  const sortOptions = [
    { value: 'popular', label: 'Most Popular' },
    { value: 'price-low', label: 'Price: Low to High' },
    { value: 'price-high', label: 'Price: High to Low' },
    { value: 'rating', label: 'Highest Rated' },
    { value: 'newest', label: 'Newest First' }
  ];

  const toggleBrand = (brand) => {
    if (selectedBrands.includes(brand)) {
      setSelectedBrands(selectedBrands.filter(b => b !== brand));
    } else {
      setSelectedBrands([...selectedBrands, brand]);
    }
  };

  // Filter products
  const filteredProducts = useMemo(() => {
    return products.filter(item => {
      // Search filter
      if (searchQuery && !item.name.toLowerCase().includes(searchQuery.toLowerCase()) && 
          !item.description.toLowerCase().includes(searchQuery.toLowerCase())) {
        return false;
      }
      
      // Type filter
      if (selectedType !== 'all' && item.type !== selectedType) {
        return false;
      }
      
      // Category filter
      if (selectedCategory !== 'all' && item.category !== selectedCategory) {
        return false;
      }
      
      // Price filter
      if (item.price < priceRange[0] || item.price > priceRange[1]) {
        return false;
      }
      
      // Brand filter (only for products)
      if (item.type === 'product' && selectedBrands.length > 0 && !selectedBrands.includes(item.brand)) {
        return false;
      }
      
      return true;
    });
  }, [products, searchQuery, selectedType, selectedCategory, priceRange, selectedBrands]);

  // Sort products
  const sortedProducts = useMemo(() => {
    const filtered = [...filteredProducts];
    switch(sortBy) {
      case 'price-low':
        return filtered.sort((a, b) => a.price - b.price);
      case 'price-high':
        return filtered.sort((a, b) => b.price - a.price);
      case 'rating':
        return filtered.sort((a, b) => b.rating - a.rating);
      case 'newest':
        return filtered.sort((a, b) => b.id - a.id);
      default:
        return filtered; // popular
    }
  }, [filteredProducts, sortBy]);

  const clearAllFilters = () => {
    setSelectedCategory('all');
    setSelectedType('all');
    setPriceRange([0, 50000]);
    setSelectedBrands([]);
    setSortBy('popular');
    setSearchQuery('');
  };

  const hasActiveFilters = selectedCategory !== 'all' || selectedType !== 'all' || priceRange[0] > 0 || priceRange[1] < 50000 || selectedBrands.length > 0 || searchQuery;

  if (products.length === 0) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-indigo-50 via-white to-purple-50 dark:from-gray-950 dark:via-gray-900 dark:to-indigo-950">
        <Navbar />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 text-center">
          <div className="bg-white/80 dark:bg-gray-900/80 backdrop-blur-xl rounded-3xl p-12 shadow-2xl border border-gray-100 dark:border-gray-800">
            <h2 className="text-3xl font-bold text-gray-900 dark:text-white mb-4">No Products Found</h2>
            <p className="text-gray-600 dark:text-gray-400">Please check back later.</p>
          </div>
        </div>
        <Footer />
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-indigo-50/50 via-white to-purple-50/50 dark:from-gray-950 dark:via-gray-900 dark:to-indigo-950">
      <Navbar />
      
      {/* Hero Section */}
      <div className="relative bg-gradient-to-br from-indigo-900 via-purple-900 to-pink-800 dark:from-gray-900 dark:via-indigo-950 dark:to-purple-950 overflow-hidden">
        <div className="absolute inset-0">
          <div className="absolute top-20 left-10 w-72 h-72 bg-indigo-500 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-pulse" />
          <div className="absolute top-40 right-10 w-72 h-72 bg-purple-500 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-pulse animation-delay-2000" />
          <div className="absolute bottom-20 left-1/2 w-72 h-72 bg-pink-500 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-pulse animation-delay-4000" />
          <div className="absolute inset-0 bg-[linear-gradient(to_right,#ffffff0d_1px,transparent_1px),linear-gradient(to_bottom,#ffffff0d_1px,transparent_1px)] bg-[size:40px_40px]" />
        </div>
        
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
          <div className="text-center">
            <div className="inline-flex items-center bg-white/10 backdrop-blur-xl px-5 py-2.5 rounded-full border border-white/20 shadow-2xl mb-6">
              <span className="relative flex h-2.5 w-2.5">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-green-400 opacity-75" />
                <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-green-500" />
              </span>
              <span className="ml-2 text-sm font-medium text-white/90">Premium Collection 2026</span>
            </div>
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-black text-white mb-6">
              Discover Our{' '}
              <span className="bg-gradient-to-r from-yellow-300 via-pink-300 to-purple-300 bg-clip-text text-transparent">
                Products & Courses
              </span>
            </h1>
            <p className="text-xl text-gray-200 max-w-3xl mx-auto">
              Explore our curated selection of premium products and professional courses
            </p>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        {/* Header with Stats */}
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-8">
          <div>
            <div className="flex items-center gap-3 mb-2">
              <h2 className="text-3xl md:text-4xl font-bold text-gray-900 dark:text-white">
                All Items
              </h2>
              <span className="px-3 py-1 bg-gradient-to-r from-indigo-100 to-purple-100 dark:from-indigo-900/50 dark:to-purple-900/50 rounded-full text-indigo-700 dark:text-indigo-300 text-sm font-medium">
                {sortedProducts.length} items
              </span>
            </div>
            <p className="text-gray-600 dark:text-gray-400">
              Find the perfect product or course for your needs
            </p>
          </div>
          
          <div className="flex items-center gap-4 mt-4 md:mt-0">
            {/* Search Bar */}
            <div className="relative">
              <MagnifyingGlassIcon className="absolute left-3 top-1/2 transform -translate-y-1/2 h-5 w-5 text-gray-400" />
              <input
                type="text"
                placeholder="Search products or courses..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-64 pl-10 pr-4 py-2.5 bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-700 rounded-2xl text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500 dark:focus:ring-indigo-400 focus:border-transparent transition-all"
              />
            </div>
            
            <button
              onClick={() => setShowFilters(!showFilters)}
              className="lg:hidden flex items-center px-4 py-2.5 bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-700 rounded-2xl text-sm font-medium text-gray-700 dark:text-gray-300 hover:bg-gray-50 dark:hover:bg-gray-800 transition-all"
            >
              <AdjustmentsHorizontalIcon className="h-5 w-5 mr-2" />
              Filters
              {hasActiveFilters && (
                <span className="ml-2 bg-gradient-to-r from-indigo-500 to-purple-500 text-white w-5 h-5 rounded-full text-xs flex items-center justify-center">
                  {selectedBrands.length + (selectedCategory !== 'all' ? 1 : 0) + (selectedType !== 'all' ? 1 : 0) + (priceRange[0] > 0 || priceRange[1] < 50000 ? 1 : 0) + (searchQuery ? 1 : 0)}
                </span>
              )}
            </button>
          </div>
        </div>

        <div className="flex flex-col lg:flex-row gap-8">
          {/* Filters Sidebar */}
          <div className={`
            lg:w-80 lg:block
            ${showFilters ? 'block' : 'hidden'}
            fixed lg:relative inset-0 lg:inset-auto z-50 lg:z-auto
            bg-white/95 dark:bg-gray-900/95 lg:bg-transparent
            backdrop-blur-xl lg:backdrop-blur-none
            p-6 lg:p-0
            overflow-y-auto lg:overflow-visible
            ${showFilters ? 'animate-fade-in' : ''}
          `}>
            {/* Mobile close button */}
            <div className="flex justify-between items-center lg:hidden mb-6">
              <h2 className="text-xl font-bold bg-gradient-to-r from-indigo-600 to-purple-600 bg-clip-text text-transparent">
                Filters
              </h2>
              <button 
                onClick={() => setShowFilters(false)} 
                className="p-2 hover:bg-gray-100 dark:hover:bg-gray-800 rounded-xl transition-colors"
              >
                <XMarkIcon className="h-6 w-6 text-gray-500" />
              </button>
            </div>

            {/* Filter Card */}
            <div className="bg-white dark:bg-gray-900/50 backdrop-blur-xl rounded-3xl border border-gray-100 dark:border-gray-800 p-6 shadow-xl">
              {/* Filter Header */}
              <div className="flex justify-between items-center mb-6">
                <div className="flex items-center gap-2">
                  <FunnelIcon className="h-5 w-5 text-indigo-600 dark:text-indigo-400" />
                  <h3 className="text-lg font-bold text-gray-900 dark:text-white">Filter Items</h3>
                </div>
                {hasActiveFilters && (
                  <button
                    onClick={clearAllFilters}
                    className="flex items-center gap-1 text-sm text-indigo-600 dark:text-indigo-400 hover:text-indigo-700 font-medium transition-colors"
                  >
                    <ArrowPathIcon className="h-4 w-4" />
                    Clear all
                  </button>
                )}
              </div>

              {/* Type Filter */}
              <div className="mb-8">
                <h4 className="text-sm font-semibold text-gray-900 dark:text-white uppercase tracking-wider mb-4">
                  Type
                </h4>
                <div className="space-y-3">
                  <label className="flex items-center group cursor-pointer">
                    <input
                      type="radio"
                      name="type"
                      value="all"
                      checked={selectedType === 'all'}
                      onChange={() => setSelectedType('all')}
                      className="h-4 w-4 text-indigo-600 focus:ring-indigo-500 border-gray-300 rounded-full"
                    />
                    <span className="ml-3 text-sm text-gray-700 dark:text-gray-300 group-hover:text-indigo-600 dark:group-hover:text-indigo-400 capitalize transition-colors">
                      All Items
                    </span>
                  </label>
                  <label className="flex items-center group cursor-pointer">
                    <input
                      type="radio"
                      name="type"
                      value="product"
                      checked={selectedType === 'product'}
                      onChange={() => setSelectedType('product')}
                      className="h-4 w-4 text-indigo-600 focus:ring-indigo-500 border-gray-300 rounded-full"
                    />
                    <span className="ml-3 text-sm text-gray-700 dark:text-gray-300 group-hover:text-indigo-600 dark:group-hover:text-indigo-400 capitalize transition-colors">
                      Products Only
                    </span>
                  </label>
                  <label className="flex items-center group cursor-pointer">
                    <input
                      type="radio"
                      name="type"
                      value="course"
                      checked={selectedType === 'course'}
                      onChange={() => setSelectedType('course')}
                      className="h-4 w-4 text-indigo-600 focus:ring-indigo-500 border-gray-300 rounded-full"
                    />
                    <span className="ml-3 text-sm text-gray-700 dark:text-gray-300 group-hover:text-indigo-600 dark:group-hover:text-indigo-400 capitalize transition-colors">
                      Courses Only
                    </span>
                  </label>
                </div>
              </div>

              {/* Categories */}
              <div className="mb-8">
                <h4 className="text-sm font-semibold text-gray-900 dark:text-white uppercase tracking-wider mb-4">
                  Categories
                </h4>
                <div className="space-y-3">
                  {categories.map((category) => (
                    <label key={category} className="flex items-center group cursor-pointer">
                      <input
                        type="radio"
                        name="category"
                        value={category}
                        checked={selectedCategory === category}
                        onChange={(e) => setSelectedCategory(e.target.value)}
                        className="h-4 w-4 text-indigo-600 focus:ring-indigo-500 border-gray-300 rounded-full"
                      />
                      <span className="ml-3 text-sm text-gray-700 dark:text-gray-300 group-hover:text-indigo-600 dark:group-hover:text-indigo-400 capitalize transition-colors">
                        {category === 'all' ? 'All Categories' : category}
                      </span>
                    </label>
                  ))}
                </div>
              </div>

              {/* Price Range */}
              <div className="mb-8">
                <h4 className="text-sm font-semibold text-gray-900 dark:text-white uppercase tracking-wider mb-4">
                  Price Range (EGP)
                </h4>
                <div className="space-y-4">
                  <div className="flex items-center gap-3">
                    <div className="flex-1">
                      <label className="block text-xs text-gray-500 mb-1">Min</label>
                      <input
                        type="number"
                        value={priceRange[0]}
                        onChange={(e) => setPriceRange([parseInt(e.target.value) || 0, priceRange[1]])}
                        className="w-full px-4 py-2.5 bg-gray-50 dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500 transition-all"
                        min="0"
                        max={priceRange[1]}
                      />
                    </div>
                    <span className="text-gray-400 mt-6">—</span>
                    <div className="flex-1">
                      <label className="block text-xs text-gray-500 mb-1">Max</label>
                      <input
                        type="number"
                        value={priceRange[1]}
                        onChange={(e) => setPriceRange([priceRange[0], parseInt(e.target.value) || 0])}
                        className="w-full px-4 py-2.5 bg-gray-50 dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500 transition-all"
                        min={priceRange[0]}
                        max="100000"
                      />
                    </div>
                  </div>
                  
                  {/* Price Range Slider */}
                  <div className="px-2">
                    <input
                      type="range"
                      min="0"
                      max="50000"
                      value={priceRange[1]}
                      onChange={(e) => setPriceRange([priceRange[0], parseInt(e.target.value)])}
                      className="w-full h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer accent-indigo-600"
                    />
                  </div>
                </div>
              </div>

              {/* Brands (only for products) */}
              {brands.length > 0 && (
                <div className="mb-8">
                  <h4 className="text-sm font-semibold text-gray-900 dark:text-white uppercase tracking-wider mb-4">
                    Brands
                  </h4>
                  <div className="space-y-3 max-h-48 overflow-y-auto custom-scrollbar pr-2">
                    {brands.map((brand) => (
                      <label key={brand} className="flex items-center group cursor-pointer">
                        <input
                          type="checkbox"
                          checked={selectedBrands.includes(brand)}
                          onChange={() => toggleBrand(brand)}
                          className="h-4 w-4 text-indigo-600 focus:ring-indigo-500 border-gray-300 rounded transition-colors"
                        />
                        <span className="ml-3 text-sm text-gray-700 dark:text-gray-300 group-hover:text-indigo-600 dark:group-hover:text-indigo-400 transition-colors">
                          {brand}
                        </span>
                      </label>
                    ))}
                  </div>
                </div>
              )}

              {/* Active Filters */}
              {hasActiveFilters && (
                <div className="pt-6 border-t border-gray-100 dark:border-gray-800">
                  <h4 className="text-xs font-medium text-gray-500 mb-3">Active Filters</h4>
                  <div className="flex flex-wrap gap-2">
                    {selectedType !== 'all' && (
                      <span className="inline-flex items-center px-3 py-1.5 bg-gradient-to-r from-indigo-100 to-purple-100 dark:from-indigo-900/30 dark:to-purple-900/30 rounded-xl text-xs font-medium text-indigo-700 dark:text-indigo-300">
                        {selectedType === 'product' ? 'Products' : 'Courses'}
                        <button onClick={() => setSelectedType('all')} className="ml-2 hover:text-indigo-900">
                          <XMarkIcon className="h-3 w-3" />
                        </button>
                      </span>
                    )}
                    {selectedCategory !== 'all' && (
                      <span className="inline-flex items-center px-3 py-1.5 bg-gradient-to-r from-indigo-100 to-purple-100 dark:from-indigo-900/30 dark:to-purple-900/30 rounded-xl text-xs font-medium text-indigo-700 dark:text-indigo-300">
                        {selectedCategory}
                        <button onClick={() => setSelectedCategory('all')} className="ml-2 hover:text-indigo-900">
                          <XMarkIcon className="h-3 w-3" />
                        </button>
                      </span>
                    )}
                    {(priceRange[0] > 0 || priceRange[1] < 50000) && (
                      <span className="inline-flex items-center px-3 py-1.5 bg-gradient-to-r from-purple-100 to-pink-100 dark:from-purple-900/30 dark:to-pink-900/30 rounded-xl text-xs font-medium text-purple-700 dark:text-purple-300">
                        EGP {priceRange[0]} - {priceRange[1]}
                        <button onClick={() => setPriceRange([0, 50000])} className="ml-2 hover:text-purple-900">
                          <XMarkIcon className="h-3 w-3" />
                        </button>
                      </span>
                    )}
                    {selectedBrands.map(brand => (
                      <span key={brand} className="inline-flex items-center px-3 py-1.5 bg-gradient-to-r from-pink-100 to-rose-100 dark:from-pink-900/30 dark:to-rose-900/30 rounded-xl text-xs font-medium text-pink-700 dark:text-pink-300">
                        {brand}
                        <button onClick={() => toggleBrand(brand)} className="ml-2 hover:text-pink-900">
                          <XMarkIcon className="h-3 w-3" />
                        </button>
                      </span>
                    ))}
                  </div>
                </div>
              )}
            </div>

            {/* Apply filters button for mobile */}
            <button
              onClick={() => setShowFilters(false)}
              className="lg:hidden w-full mt-4 px-6 py-3.5 bg-gradient-to-r from-indigo-600 to-purple-600 text-white font-medium rounded-2xl hover:from-indigo-700 hover:to-purple-700 transition-all shadow-lg hover:shadow-indigo-500/25"
            >
              Apply Filters
            </button>
          </div>

          {/* Products Grid */}
          <div className="flex-1">
            {/* Sort Bar */}
            <div className="flex justify-between items-center mb-6">
              <div className="text-sm text-gray-600 dark:text-gray-400">
                <span className="font-semibold text-indigo-600 dark:text-indigo-400">{sortedProducts.length}</span> items found
              </div>
              
              <div className="relative">
                <select
                  value={sortBy}
                  onChange={(e) => setSortBy(e.target.value)}
                  className="appearance-none w-56 bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-700 rounded-2xl px-4 py-2.5 pr-10 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500 dark:focus:ring-indigo-400 transition-all"
                >
                  {sortOptions.map((option) => (
                    <option key={option.value} value={option.value}>
                      {option.label}
                    </option>
                  ))}
                </select>
                <ChevronDownIcon className="absolute right-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400 pointer-events-none" />
              </div>
            </div>

           {sortedProducts.length > 0 ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 auto-rows-fr">
              {sortedProducts.map((item, index) => (
                <div
                  key={item.id}
                  className="animate-fade-in-up h-full group cursor-pointer"
                  style={{ animationDelay: `${index * 50}ms` }}
                  onClick={() => {
                    if (item.type === 'course') {
                      navigate(`/book/${item.slug}`);
                    } else {
                      navigate(`/product/${item.id}`);
                    }
                  }}
                >
                  <div className="h-full relative">
                    {/* Course Badge */}
                    {item.type === 'course' && (
                      <div className="absolute top-4 left-4 z-10">
                        <span className="px-3 py-1.5 bg-gradient-to-r from-purple-500 to-pink-500 text-white text-xs font-bold rounded-full shadow-lg flex items-center gap-1">
                          <AcademicCapIcon className="w-3 h-3" />
                          Course
                        </span>
                      </div>
                    )}
                    
                    {/* Course Details Preview */}
                    {item.type === 'course' && (
                      <div className="absolute top-4 right-4 z-10 flex gap-2">
                        <span className="px-2 py-1 bg-white/90 backdrop-blur-sm rounded-lg text-xs font-medium text-gray-700 flex items-center gap-1">
                          <ClockIcon className="w-3 h-3" />
                          {item.duration}
                        </span>
                        <span className="px-2 py-1 bg-white/90 backdrop-blur-sm rounded-lg text-xs font-medium text-gray-700 flex items-center gap-1">
                          <UserGroupIcon className="w-3 h-3" />
                          {item.students}+
                        </span>
                      </div>
                    )}
                    
                    <ProductCard product={item} />
                    
                    {/* Book Now Overlay for Courses */}
                    {item.type === 'course' && (
                      <div className="absolute inset-0 bg-gradient-to-t from-purple-900/90 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 rounded-3xl flex items-end justify-center p-6">
                        <button className="w-full py-3 bg-gradient-to-r from-purple-500 to-pink-500 text-white font-bold rounded-xl hover:from-purple-600 hover:to-pink-600 transition-all duration-500 shadow-lg transform hover:scale-105">
                          Book Now
                        </button>
                      </div>
                    )}
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <div className="text-center py-20 bg-white dark:bg-gray-900/50 backdrop-blur-xl rounded-3xl border border-gray-100 dark:border-gray-800">
              <div className="inline-flex items-center justify-center w-20 h-20 bg-gradient-to-r from-indigo-100 to-purple-100 dark:from-indigo-900/30 dark:to-purple-900/30 rounded-2xl mb-6">
                <MagnifyingGlassIcon className="h-10 w-10 text-indigo-600 dark:text-indigo-400" />
              </div>
              <h3 className="text-2xl font-bold text-gray-900 dark:text-white mb-2">No items found</h3>
              <p className="text-gray-600 dark:text-gray-400 mb-6">Try adjusting your search or filters</p>
              <button
                onClick={clearAllFilters}
                className="px-6 py-3 bg-gradient-to-r from-indigo-600 to-purple-600 text-white font-medium rounded-2xl hover:from-indigo-700 hover:to-purple-700 transition-all shadow-lg hover:shadow-indigo-500/25"
              >
                Clear Filters
              </button>
            </div>
          )}
          </div>
        </div>
      </div>

      <Footer />
    </div>
  );
};

export default Products;