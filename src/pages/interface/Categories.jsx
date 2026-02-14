// Categories.jsx - English version
import Navbar from '../../components/interface/Navbar';
import Footer from '../../components/interface/Footer';
import CategoryCard from '../../components/interface/CategoryCard';
import { Link } from 'react-router-dom';

// ========== Real SVG Icons ==========
const Icons = {
  Sparkles: ({ className = "w-5 h-5" }) => (
    <svg className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9.813 15.904L9 18.75l-.813-2.846a4.5 4.5 0 00-3.09-3.09L2.25 12l2.846-.813a4.5 4.5 0 003.09-3.09L9 5.25l.813 2.846a4.5 4.5 0 003.09 3.09L15.75 12l-2.846.813a4.5 4.5 0 00-3.09 3.09z" />
    </svg>
  ),
  Fire: ({ className = "w-5 h-5" }) => (
    <svg className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M17.657 18.657A8 8 0 016.343 7.343S7 9 9 10c0-2 .5-5 2.986-7C14 5 16.09 5.777 17.656 7.343A7.975 7.975 0 0120 13a7.975 7.975 0 01-2.343 5.657z" />
    </svg>
  ),
  ChevronRight: ({ className = "w-5 h-5" }) => (
    <svg className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 5l7 7-7 7" />
    </svg>
  ),
  Star: ({ className = "w-5 h-5" }) => (
    <svg className={className} fill="currentColor" viewBox="0 0 20 20">
      <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
    </svg>
  ),
  Computer: ({ className = "w-6 h-6" }) => (
    <svg className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9.75 17L9 20l-1 1h8l-1-1-.75-3M3 13h18M5 17h14a2 2 0 002-2V5a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
    </svg>
  ),
  Shirt: ({ className = "w-6 h-6" }) => (
    <svg className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M16.5 6.5L12 3 7.5 6.5 3 5.5v12l9 5 9-5v-12l-4.5 1z" />
    </svg>
  ),
  Home: ({ className = "w-6 h-6" }) => (
    <svg className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6" />
    </svg>
  ),
  Sport: ({ className = "w-6 h-6" }) => (
    <svg className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M13 10V3L4 14h7v7l9-11h-7z" />
    </svg>
  ),
  Beauty: ({ className = "w-6 h-6" }) => (
    <svg className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 8v13m0-13V6a2 2 0 112 2h-2zm0 0V5.5A2.5 2.5 0 109.5 8H12zm-7 4h14M5 12a2 2 0 110-4h14a2 2 0 110 4M5 12v7a2 2 0 002 2h10a2 2 0 002-2v-7" />
    </svg>
  ),
  Book: ({ className = "w-6 h-6" }) => (
    <svg className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253" />
    </svg>
  ),
  Game: ({ className = "w-6 h-6" }) => (
    <svg className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M14.752 11.168l-3.197-2.132A1 1 0 0010 9.87v4.263a1 1 0 001.555.832l3.197-2.132a1 1 0 000-1.664z" />
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
    </svg>
  ),
  Car: ({ className = "w-6 h-6" }) => (
    <svg className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M8 7h8m-8 7h8m-8-3h8M3 3h18v18H3V3z" />
    </svg>
  ),
};

const Categories = () => {
  const categories = [
    {
      id: 1,
      name: 'Electronics',
      slug: 'electronics',
      image: 'https://images.unsplash.com/photo-1498049794561-7780e7231661?w=600',
      productCount: 124,
      discount: 30,
      icon: Icons.Computer,
      description: 'Latest gadgets, laptops, smartphones, and accessories',
      subcategories: ['Laptops', 'Phones', 'Accessories', 'Audio', 'Gaming'],
      avgPrice: 8500,
      rating: 4.8,
      brandCount: 45,
      gradient: 'from-blue-500 to-cyan-500',
      bgGradient: 'from-blue-50 to-cyan-50 dark:from-blue-950/30 dark:to-cyan-950/30'
    },
    {
      id: 2,
      name: 'Fashion',
      slug: 'fashion',
      image: 'https://images.unsplash.com/photo-1445205170230-053b83016050?w=600',
      productCount: 189,
      discount: 25,
      icon: Icons.Shirt,
      description: 'Trendy clothing, shoes, and accessories for men and women',
      subcategories: ['Men', 'Women', 'Kids', 'Shoes', 'Accessories'],
      avgPrice: 2200,
      rating: 4.6,
      brandCount: 78,
      gradient: 'from-purple-500 to-pink-500',
      bgGradient: 'from-purple-50 to-pink-50 dark:from-purple-950/30 dark:to-pink-950/30'
    },
    {
      id: 3,
      name: 'Home & Living',
      slug: 'home-living',
      image: 'https://images.unsplash.com/photo-1484101403633-562f891dc89a?w=600',
      productCount: 156,
      discount: 20,
      icon: Icons.Home,
      description: 'Furniture, decor, kitchenware, and home essentials',
      subcategories: ['Furniture', 'Decor', 'Kitchen', 'Bedding', 'Lighting'],
      avgPrice: 4300,
      rating: 4.7,
      brandCount: 32,
      gradient: 'from-green-500 to-emerald-500',
      bgGradient: 'from-green-50 to-emerald-50 dark:from-green-950/30 dark:to-emerald-950/30'
    },
    {
      id: 4,
      name: 'Sports',
      slug: 'sports',
      image: 'https://images.unsplash.com/photo-1517649763962-0c623066013b?w=600',
      productCount: 67,
      discount: 15,
      icon: Icons.Sport,
      description: 'Sportswear, equipment, and outdoor gear',
      subcategories: ['Gym', 'Running', 'Yoga', 'Outdoor', 'Team Sports'],
      avgPrice: 1800,
      rating: 4.5,
      brandCount: 28,
      gradient: 'from-orange-500 to-red-500',
      bgGradient: 'from-orange-50 to-red-50 dark:from-orange-950/30 dark:to-red-950/30'
    },
    {
      id: 5,
      name: 'Beauty',
      slug: 'beauty',
      image: 'https://images.unsplash.com/photo-1596462502278-27bfdc403348?w=600',
      productCount: 92,
      discount: 20,
      icon: Icons.Beauty,
      description: 'Skincare, makeup, haircare, and fragrances',
      subcategories: ['Skincare', 'Makeup', 'Haircare', 'Fragrance', 'Tools'],
      avgPrice: 950,
      rating: 4.9,
      brandCount: 56,
      gradient: 'from-pink-500 to-rose-500',
      bgGradient: 'from-pink-50 to-rose-50 dark:from-pink-950/30 dark:to-rose-950/30'
    },
    {
      id: 6,
      name: 'Books',
      slug: 'books',
      image: 'https://images.unsplash.com/photo-1495446815901-a7297e633e8d?w=600',
      productCount: 203,
      discount: null,
      icon: Icons.Book,
      description: 'Bestsellers, fiction, non-fiction, and academic books',
      subcategories: ['Fiction', 'Non-Fiction', 'Academic', 'Children', 'Comics'],
      avgPrice: 350,
      rating: 4.4,
      brandCount: 67,
      gradient: 'from-yellow-500 to-amber-500',
      bgGradient: 'from-yellow-50 to-amber-50 dark:from-yellow-950/30 dark:to-amber-950/30'
    },
    {
      id: 7,
      name: 'Toys & Games',
      slug: 'toys-games',
      image: 'https://images.unsplash.com/photo-1558060370-d644479cb6f7?w=600',
      productCount: 88,
      discount: 40,
      icon: Icons.Game,
      description: 'Toys, board games, video games, and puzzles',
      subcategories: ['Video Games', 'Board Games', 'Action Figures', 'Puzzles', 'Outdoor'],
      avgPrice: 650,
      rating: 4.7,
      brandCount: 41,
      gradient: 'from-indigo-500 to-purple-500',
      bgGradient: 'from-indigo-50 to-purple-50 dark:from-indigo-950/30 dark:to-purple-950/30'
    },
    {
      id: 8,
      name: 'Automotive',
      slug: 'automotive',
      image: 'https://images.unsplash.com/photo-1487754180451-c456f719a1fc?w=600',
      productCount: 45,
      discount: 10,
      icon: Icons.Car,
      description: 'Car accessories, tools, and maintenance products',
      subcategories: ['Car Care', 'Interior', 'Exterior', 'Tools', 'Electronics'],
      avgPrice: 3200,
      rating: 4.3,
      brandCount: 19,
      gradient: 'from-gray-500 to-slate-500',
      bgGradient: 'from-gray-50 to-slate-50 dark:from-gray-950/30 dark:to-slate-950/30'
    }
  ];

  const featuredBrands = [
    { name: 'Apple', logo: 'https://images.unsplash.com/photo-1611186872048-5d3a9e4f9b3b?w=200', gradient: 'from-gray-900 to-gray-700' },
    { name: 'Samsung', logo: 'https://images.unsplash.com/photo-1610945415295-d9bbf067e59c?w=200', gradient: 'from-blue-600 to-blue-400' },
    { name: 'Nike', logo: 'https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=200', gradient: 'from-red-600 to-red-400' },
    { name: 'Adidas', logo: 'https://images.unsplash.com/photo-1587563871167-1ee9c731aefb?w=200', gradient: 'from-black to-gray-800' },
    { name: 'Sony', logo: 'https://images.unsplash.com/photo-1618366712010-f4ae9c647dcb?w=200', gradient: 'from-blue-500 to-cyan-500' },
    { name: 'Dyson', logo: 'https://images.unsplash.com/photo-1558317374-067fb5f30001?w=200', gradient: 'from-purple-600 to-pink-600' }
  ];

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
          
          {/* Floating particles */}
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
            <div className="inline-flex items-center bg-white/10 backdrop-blur-xl px-5 py-2.5 rounded-full border border-white/20 shadow-2xl mb-8 hover:border-white/30 transition-all duration-500 group">
              <span className="relative flex h-2.5 w-2.5">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-green-400 opacity-75" />
                <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-green-500" />
              </span>
              <span className="ml-2 text-sm font-medium text-white/90 group-hover:text-white transition-colors">
                EXPLORE CATEGORIES
              </span>
              <Icons.ChevronRight />
            </div>
            
            <h1 className="text-5xl md:text-6xl lg:text-7xl font-black text-white mb-6">
              Shop by{' '}
              <span className="bg-gradient-to-r from-yellow-300 via-pink-300 to-purple-300 bg-clip-text text-transparent">
                Category
              </span>
            </h1>
            
            <p className="text-xl md:text-2xl text-white max-w-2xl mx-auto leading-relaxed">
              Discover{' '}
              <span className="text-white font-semibold px-3 py-1 bg-white/10 rounded-lg">
                {categories.length}+ categories
              </span>{' '}
              with thousands of premium products waiting for you
            </p>

            {/* Stats */}
            <div className="flex justify-center gap-8 mt-12">
              <div className="text-center">
                <div className="text-3xl md:text-4xl font-black bg-gradient-to-r from-yellow-300 via-pink-300 to-purple-300 bg-clip-text text-transparent">
                  {categories.length}+
                </div>
                <div className="text-sm text-indigo-200">Categories</div>
              </div>
              <div className="w-px h-10 bg-white/20" />
              <div className="text-center">
                <div className="text-3xl md:text-4xl font-black bg-gradient-to-r from-yellow-300 via-pink-300 to-purple-300 bg-clip-text text-transparent">
                  1000+
                </div>
                <div className="text-sm text-indigo-200">Products</div>
              </div>
              <div className="w-px h-10 bg-white/20" />
              <div className="text-center">
                <div className="text-3xl md:text-4xl font-black bg-gradient-to-r from-yellow-300 via-pink-300 to-purple-300 bg-clip-text text-transparent">
                  50+
                </div>
                <div className="text-sm text-indigo-200">Brands</div>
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

      {/* Categories Grid */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6 auto-rows-fr">
          {categories.map((category, index) => (
            <div
              key={category.id}
              className="animate-fade-in-up h-full"
              style={{ animationDelay: `${index * 50}ms` }}
            >
              <CategoryCard category={category} />
            </div>
          ))}
        </div>
      </div>

      {/* Featured Brands Section */}
      <div className="relative py-20 overflow-hidden">
        <div className="absolute inset-0">
          <div className="absolute top-0 left-0 w-96 h-96 bg-indigo-200 dark:bg-indigo-900/20 rounded-full blur-3xl opacity-30" />
          <div className="absolute bottom-0 right-0 w-96 h-96 bg-purple-200 dark:bg-purple-900/20 rounded-full blur-3xl opacity-30" />
        </div>

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <div className="inline-flex items-center gap-2 px-4 py-2 bg-gradient-to-r from-indigo-100 to-purple-100 dark:from-indigo-900/30 dark:to-purple-900/30 rounded-full text-indigo-700 dark:text-indigo-300 text-sm font-medium mb-4">
              <Icons.Sparkles />
              <span>Premium Partners</span>
            </div>
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 dark:text-white mb-4">
              Featured Brands
            </h2>
            <p className="text-lg text-gray-600 dark:text-gray-400 max-w-2xl mx-auto">
              Shop from world-class brands you love and trust
            </p>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
            {featuredBrands.map((brand, index) => (
              <div
                key={brand.name}
                className="group relative bg-white dark:bg-gray-900/50 backdrop-blur-xl rounded-2xl p-6 border border-gray-100 dark:border-gray-800 hover:border-indigo-200 dark:hover:border-indigo-800 transition-all duration-500 hover:shadow-xl hover:-translate-y-1"
              >
                <div className={`absolute inset-0 bg-gradient-to-br ${brand.gradient} opacity-0 group-hover:opacity-5 rounded-2xl transition-opacity duration-500`} />
                <div className="relative">
                  <div className="w-16 h-16 mx-auto mb-3 rounded-xl overflow-hidden bg-gray-100 dark:bg-gray-800">
                    <img 
                      src={brand.logo} 
                      alt={brand.name}
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <p className="text-center font-semibold text-gray-900 dark:text-white group-hover:text-indigo-600 dark:group-hover:text-indigo-400 transition-colors">
                    {brand.name}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* CTA Section */}
      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-20">
        <div className="relative bg-gradient-to-br from-indigo-900 via-purple-900 to-pink-800 rounded-3xl overflow-hidden">
          <div className="absolute inset-0">
            <div className="absolute top-0 left-0 w-full h-full bg-grid-white/[0.05] bg-[size:30px_30px]" />
          </div>
          
          <div className="relative px-8 py-16 md:py-20 text-center">
            <h3 className="text-3xl md:text-4xl font-bold text-white mb-4">
              Can't find what you're looking for?
            </h3>
            <p className="text-xl text-indigo-100 mb-8 max-w-2xl mx-auto">
              Browse all products in our comprehensive collection
            </p>
            <Link
              to="/shop"
              className="group relative inline-flex items-center px-8 py-4 bg-white text-indigo-900 font-semibold rounded-2xl hover:bg-indigo-50 transition-all duration-500 shadow-2xl hover:shadow-indigo-500/25 transform hover:scale-105 overflow-hidden"
            >
              <span className="absolute inset-0 bg-gradient-to-r from-transparent via-indigo-500/10 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-700" />
              View All Products
              <Icons.ChevronRight />
            </Link>
          </div>
        </div>
      </div>

      <Footer />
    </div>
  );
};

export default Categories;