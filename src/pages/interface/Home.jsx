// Home.jsx - الكود الكامل والمصحح
import Navbar from '../../components/interface/Navbar';
import ProductCard from '../../components/interface/ProductCard';
import Footer from '../../components/interface/Footer';
import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';

const dummyProducts = [
  {
    id: 1,
    name: 'Sony WH-1000XM4',
    description: 'Industry-leading noise cancelling, 30h battery',
    price: 7200,
    compare_price: 8500,
    main_image: 'https://images.unsplash.com/photo-1618366712010-f4ae9c647dcb',
    brand: 'Sony',
    rating: 4.8,
    reviews: 234,
    inStock: true
  },
  {
    id: 2,
    name: 'Apple Watch Series 9',
    description: 'GPS, heart rate monitor, waterproof',
    price: 15999,
    compare_price: 17999,
    main_image: 'https://images.unsplash.com/photo-1546868871-7041f2a55e12',
    brand: 'Apple',
    rating: 4.7,
    reviews: 423,
    inStock: true
  },
  {
    id: 3,
    name: 'Fjallraven Kanken Backpack',
    description: 'Waterproof, 16L capacity, classic design',
    price: 1800,
    compare_price: 2200,
    main_image: 'https://images.unsplash.com/photo-1553062407-98eeb64c6a62',
    brand: 'Fjallraven',
    rating: 4.6,
    reviews: 156,
    inStock: true
  },
  {
    id: 4,
    name: 'Ray-Ban Aviator',
    description: 'Classic aviator, UV protection, polarized',
    price: 2850,
    compare_price: 3200,
    main_image: 'https://images.unsplash.com/photo-1572635196237-14b3f281503f',
    brand: 'Ray-Ban',
    rating: 4.9,
    reviews: 567,
    inStock: true
  },
];

// Premium SVG Icons Collection
const Icons = {
  Rocket: () => (
    <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15.59 14.37a6 6 0 01-5.84 7.38v-4.8m5.84-2.58a14.98 14.98 0 006.16-12.12A14.98 14.98 0 009.631 8.41m5.96 5.96a14.926 14.926 0 01-5.841 2.58m-.119-8.54a6 6 0 00-7.381 5.84h4.8m2.581-5.84a14.927 14.927 0 00-2.58 5.84m2.699 2.7c-.103.021-.207.041-.311.06a15.09 15.09 0 01-2.448-2.448 14.9 14.9 0 01.06-.312m-2.24 2.39a4.493 4.493 0 00-1.757 4.306 4.493 4.493 0 004.306-1.758M16.5 9a1.5 1.5 0 11-3 0 1.5 1.5 0 013 0z" />
    </svg>
  ),
  Categories: () => (
    <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2H6a2 2 0 01-2-2V6zM14 6a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2h-2a2 2 0 01-2-2V6zM4 16a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2H6a2 2 0 01-2-2v-2zM14 16a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2h-2a2 2 0 01-2-2v-2z" />
    </svg>
  ),
  ArrowRight: () => (
    <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7l5 5m0 0l-5 5m5-5H6" />
    </svg>
  ),
  ArrowRightSmall: () => (
    <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
    </svg>
  ),
  ArrowLongRight: () => (
    <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
    </svg>
  ),
  Sparkles: () => (
    <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 3v4M3 5h4M6 17v4m-2-2h4m5-16l2.286 6.857L21 12l-5.714 2.143L13 21l-2.286-6.857L5 12l5.714-2.143L13 3z" />
    </svg>
  ),
  ShoppingBag: () => (
    <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z" />
    </svg>
  ),
  Heart: () => (
    <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
    </svg>
  ),
  CheckCircle: () => (
    <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-5m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
    </svg>
  ),
  Truck: () => (
    <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 17a2 2 0 11-4 0 2 2 0 014 0zM19 17a2 2 0 11-4 0 2 2 0 014 0z" />
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 16V6a1 1 0 00-1-1H4a1 1 0 00-1 1v10a1 1 0 001 1h1m8-1a1 1 0 01-1 1H9m4-1V8a1 1 0 011-1h2.586a1 1 0 01.707.293l3.414 3.414a1 1 0 01.293.707V16a1 1 0 01-1 1h-1m-6-1a1 1 0 001 1h1M5 17a2 2 0 104 0m-4 0a2 2 0 114 0m6 0a2 2 0 104 0m-4 0a2 2 0 114 0" />
    </svg>
  ),
  Lock: () => (
    <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" />
    </svg>
  ),
  Lightning: () => (
    <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
    </svg>
  ),
  Diamond: () => (
    <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 3v4M3 5h4M6 17v4m-2-2h4m5-16l2.286 6.857L21 12l-5.714 2.143L13 21l-2.286-6.857L5 12l5.714-2.143L13 3z" />
    </svg>
  ),
  Users: () => (
    <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4.354a4 4 0 110 5.292M15 21H3v-1a6 6 0 0112 0v1zm0 0h6v-1a6 6 0 00-9-5.197M13 7a4 4 0 11-8 0 4 4 0 018 0z" />
    </svg>
  ),
  Cube: () => (
    <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M20 7l-8-4-8 4m16 0l-8 4m8-4v10l-8 4m0-10L4 7m8 4v10M4 7v10l8 4" />
    </svg>
  ),
  Clock: () => (
    <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
    </svg>
  ),
  Fire: () => (
    <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 18.657A8 8 0 016.343 7.343S7 9 9 10c0-2 .5-5 2.986-7C14 5 16.09 5.777 17.656 7.343A7.975 7.975 0 0120 13a7.975 7.975 0 01-2.343 5.657z" />
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9.879 16.121A3 3 0 1012.015 11L11 14H9c0 .768.293 1.536.879 2.121z" />
    </svg>
  ),
  Discount: () => (
    <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M7 7h.01M7 3h5c.512 0 1.024.195 1.414.586l5 5a2 2 0 010 2.828l-7 7a2 2 0 01-2.828 0l-5-5A1.994 1.994 0 013 12V7a4 4 0 014-4z" />
    </svg>
  ),
  Star: () => (
    <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20">
      <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
    </svg>
  ),
  Play: () => (
    <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14.752 11.168l-3.197-2.132A1 1 0 0010 9.87v4.263a1 1 0 001.555.832l3.197-2.132a1 1 0 000-1.664z" />
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
    </svg>
  ),
  ChevronRight: () => (
    <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
    </svg>
  )
};

const Home = () => {
  const navigate = useNavigate();
  const [isVisible, setIsVisible] = useState({
    hero: false,
    featured: false,
    features: false
  });

  useEffect(() => {
    const handleScroll = () => {
      const heroSection = document.getElementById('hero-section');
      const featuredSection = document.getElementById('featured-section');
      const featuresSection = document.getElementById('features-section');

      if (heroSection) {
        const rect = heroSection.getBoundingClientRect();
        if (rect.top < window.innerHeight - 100) {
          setIsVisible(prev => ({ ...prev, hero: true }));
        }
      }

      if (featuredSection) {
        const rect = featuredSection.getBoundingClientRect();
        if (rect.top < window.innerHeight - 100) {
          setIsVisible(prev => ({ ...prev, featured: true }));
        }
      }

      if (featuresSection) {
        const rect = featuresSection.getBoundingClientRect();
        if (rect.top < window.innerHeight - 100) {
          setIsVisible(prev => ({ ...prev, features: true }));
        }
      }
    };

    window.addEventListener('scroll', handleScroll);
    handleScroll();
    
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <div className="min-h-screen bg-white dark:bg-gray-950">
      <Navbar />

      {/* Hero Section */}
      <section 
        id="hero-section"
        className="relative bg-gradient-to-br from-slate-900 via-indigo-950 to-purple-950 dark:from-gray-950 dark:via-indigo-950 dark:to-purple-950 overflow-hidden min-h-screen flex items-center"
      >
        {/* Animated Background Layers */}
        <div className="absolute inset-0">
          <div className="absolute top-20 left-10 w-96 h-96 bg-indigo-500 rounded-full mix-blend-multiply filter blur-3xl opacity-10 animate-pulse-slow" />
          <div className="absolute top-40 right-10 w-96 h-96 bg-purple-500 rounded-full mix-blend-multiply filter blur-3xl opacity-10 animate-pulse-slow animation-delay-2000" />
          <div className="absolute bottom-20 left-1/2 w-96 h-96 bg-pink-500 rounded-full mix-blend-multiply filter blur-3xl opacity-10 animate-pulse-slow animation-delay-4000" />
          
          {/* Grid Pattern */}
          <div className="absolute inset-0 bg-[linear-gradient(to_right,#ffffff0d_1px,transparent_1px),linear-gradient(to_bottom,#ffffff0d_1px,transparent_1px)] bg-[size:40px_40px]" />
          
          {/* Floating Particles */}
          {[...Array(50)].map((_, i) => (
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

        <div className={`relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-32 md:py-40 transition-all duration-1000 transform ${isVisible.hero ? 'translate-y-0 opacity-100' : 'translate-y-20 opacity-0'}`}>
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <div className="text-center lg:text-left">
              {/* Live Badge */}
              <div className="inline-flex items-center bg-white/5 backdrop-blur-xl px-5 py-2.5 rounded-full border border-white/10 shadow-2xl mb-8 hover:border-white/20 transition-all duration-500 group">
                <span className="relative flex h-2.5 w-2.5">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-green-400 opacity-75" />
                  <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-green-500" />
                </span>
                <span className="ml-2 text-sm font-medium text-white/90 group-hover:text-white transition-colors">
                  SUMMER SALE · UP TO 60% OFF
                </span>
                <Icons.ChevronRight />
              </div>
              
              {/* Main Title */}
              <h1 className={`text-5xl md:text-6xl lg:text-7xl font-black text-white leading-tight mb-6 transition-all duration-700 delay-200 ${isVisible.hero ? 'translate-y-0 opacity-100' : 'translate-y-10 opacity-0'}`}>
                Discover the{' '}
                <span className="bg-gradient-to-r from-indigo-300 via-purple-300 to-pink-300 bg-clip-text text-transparent relative inline-block">
                  Future
                  <div className="absolute -bottom-2 left-0 w-full h-1 bg-gradient-to-r from-indigo-400 to-pink-400 rounded-full animate-expand-width" />
                </span>
                <br />of Shopping
              </h1>
              
              {/* Description */}
              <p className={`mt-6 text-xl md:text-2xl text-white max-w-2xl mx-auto lg:mx-0 leading-relaxed transition-all duration-700 delay-400 ${isVisible.hero ? 'translate-y-0 opacity-100' : 'translate-y-10 opacity-0'}`}>
                Premium products curated by AI. Experience{' '}
                <span className="text-white font-semibold px-2 py-1 bg-white/10 rounded-lg">lightning-fast delivery</span>,{' '}
                <span className="text-white font-semibold px-2 py-1 bg-white/10 rounded-lg">blockchain-secured payments</span>, and{' '}
                <span className="text-white font-semibold px-2 py-1 bg-white/10 rounded-lg">premium quality</span>.
              </p>
              
              {/* CTA Buttons */}
              <div className={`mt-12 flex flex-col sm:flex-row gap-5 justify-center lg:justify-start transition-all duration-700 delay-600 ${isVisible.hero ? 'translate-y-0 opacity-100' : 'translate-y-10 opacity-0'}`}>
                <button
                  onClick={() => navigate('/shop')}
                  className="group relative px-8 py-5 bg-gradient-to-r from-indigo-500 via-purple-500 to-pink-500 text-white font-bold rounded-2xl hover:from-indigo-600 hover:via-purple-600 hover:to-pink-600 transition-all duration-500 shadow-2xl hover:shadow-indigo-500/30 flex items-center justify-center overflow-hidden hover:scale-105"
                >
                  <span className="absolute inset-0 bg-gradient-to-r from-transparent via-white/30 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-1000" />
                  <Icons.Rocket />
                  <span className="ml-2">Shop Now</span>
                  <Icons.ArrowRight />
                </button>
                
                <button
                  onClick={() => navigate('/categories')}
                  className="group px-8 py-5 border-2 border-white/30 text-white font-bold rounded-2xl hover:bg-white/10 hover:border-white/50 transition-all duration-500 backdrop-blur-sm flex items-center justify-center hover:scale-105"
                >
                  <Icons.Categories />
                  <span className="ml-2">Browse Categories</span>
                  <Icons.ArrowRightSmall />
                </button>
              </div>

              {/* Stats Cards */}
              <div className={`mt-16 grid grid-cols-3 gap-6 transition-all duration-700 delay-800 ${isVisible.hero ? 'translate-y-0 opacity-100' : 'translate-y-10 opacity-0'}`}>
                {[
                  { value: '50K+', label: 'Happy Customers', icon: Icons.Users, gradient: 'from-indigo-400 to-purple-400' },
                  { value: '10K+', label: 'Premium Products', icon: Icons.Cube, gradient: 'from-purple-400 to-pink-400' },
                  { value: '24/7', label: 'AI Support', icon: Icons.Clock, gradient: 'from-pink-400 to-orange-400' }
                ].map((stat, index) => (
                  <div
                    key={index}
                    className="group bg-white/5 backdrop-blur-xl rounded-2xl p-5 border border-white/10 hover:bg-white/10 transition-all duration-500 hover:-translate-y-2"
                  >
                    <div className={`bg-gradient-to-r ${stat.gradient} bg-clip-text`}>
                      <div className="text-white/80 mb-2 flex justify-center transform group-hover:scale-110 transition-transform duration-500">
                        <stat.icon />
                      </div>
                    </div>
                    <p className="text-2xl md:text-3xl font-bold text-white">{stat.value}</p>
                    <p className="text-xs md:text-sm text-gray-400 group-hover:text-gray-300 transition-colors">
                      {stat.label}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            {/* Hero Image - 3D Product Showcase */}
            <div className="hidden lg:block relative">
              <div className="relative perspective-2000">
                <div className="relative transform-gpu preserve-3d animate-float-3d-slow group">
                  
                  {/* Advanced Multi-layer Glow Effects */}
                  <div className="absolute -inset-4 bg-gradient-to-r from-indigo-600 via-purple-600 to-pink-600 rounded-full blur-3xl opacity-20 animate-pulse-slow" />
                  <div className="absolute -inset-2 bg-gradient-to-r from-indigo-500 via-purple-500 to-pink-500 rounded-full blur-2xl opacity-30 animate-pulse-slow animation-delay-1000" />
                  <div className="absolute inset-0 bg-gradient-to-r from-indigo-400 via-purple-400 to-pink-400 rounded-full blur-xl opacity-40 animate-pulse-slow animation-delay-2000" />
                  
                  {/* Main Image Container with 3D Transform */}
                  <div className="relative rounded-3xl overflow-hidden shadow-2xl border border-white/20 transform-gpu transition-all duration-700 group-hover:scale-[1.02] group-hover:rotate-y-3 group-hover:rotate-x-2 group-hover:translate-z-10">
                    
                    {/* Image with Parallax Effect */}
                    <div className="relative overflow-hidden">
                      <img
                        src="https://images.unsplash.com/photo-1605810230434-7631ac76ec81"
                        alt="Premium Product Showcase"
                        className="w-full h-full object-cover transform transition-all duration-1000 group-hover:scale-110 group-hover:rotate-1"
                      />
                      
                      {/* Animated Scanning Line Effect */}
                      <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/10 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-1500" />
                      
                      {/* Holographic Overlay */}
                      <div className="absolute inset-0 bg-gradient-to-br from-indigo-500/0 via-purple-500/0 to-pink-500/0 group-hover:from-indigo-500/10 group-hover:via-purple-500/10 group-hover:to-pink-500/10 transition-all duration-700" />
                    </div>
                    
                    {/* Gradient Overlay Layers */}
                    <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />
                    <div className="absolute inset-0 bg-gradient-to-r from-transparent via-black/10 to-transparent" />
                    
                    {/* Floating Badges - Premium Design */}
                    <div className="absolute -top-5 -right-5 animate-bounce-slow">
                      <div className="relative">
                        <div className="absolute inset-0 bg-gradient-to-r from-yellow-400 to-orange-500 rounded-full blur-xl opacity-50 animate-pulse-slow" />
                        <div className="relative bg-gradient-to-r from-yellow-400 to-orange-500 text-white px-6 py-3 rounded-full text-sm font-bold shadow-2xl flex items-center backdrop-blur-sm border border-white/30 transform group-hover:scale-110 transition-all duration-500">
                          <Icons.Discount />
                          <span className="ml-2">-40% Today</span>
                          <span className="absolute -top-1 -right-1 w-3 h-3 bg-green-400 rounded-full animate-ping" />
                        </div>
                      </div>
                    </div>
                    
                    <div className="absolute -bottom-5 -left-5 animate-pulse-slow">
                      <div className="relative">
                        <div className="absolute inset-0 bg-gradient-to-r from-green-400 to-emerald-500 rounded-full blur-xl opacity-50 animate-pulse-slow animation-delay-1000" />
                        <div className="relative bg-gradient-to-r from-green-400 to-emerald-500 text-white px-6 py-3 rounded-full text-sm font-bold shadow-2xl flex items-center backdrop-blur-sm border border-white/30 transform group-hover:scale-110 transition-all duration-500">
                          <Icons.Truck />
                          <span className="ml-2">Free Shipping</span>
                        </div>
                      </div>
                    </div>

                    {/* 3D Floating Elements */}
                    <div className="absolute top-1/4 -left-3 w-2 h-2 bg-white rounded-full animate-ping-slow" />
                    <div className="absolute bottom-1/3 -right-2 w-3 h-3 bg-indigo-400 rounded-full animate-ping-slow animation-delay-1000" />
                    <div className="absolute top-2/3 left-1/4 w-1.5 h-1.5 bg-purple-400 rounded-full animate-ping-slow animation-delay-2000" />
                    
                    {/* Premium Product Info Card */}
                    <div className="absolute bottom-0 left-0 right-0 p-6 md:p-8 bg-gradient-to-t from-black/95 via-black/80 to-transparent backdrop-blur-md">
                      {/* Badges */}
                      <div className="flex flex-wrap items-center gap-2 mb-4">
                        <span className="px-3 py-1.5 bg-gradient-to-r from-purple-500/40 to-pink-500/40 backdrop-blur-sm rounded-full text-xs font-bold text-white border border-white/20 shadow-xl">
                          ✦ Limited Edition
                        </span>
                        <span className="px-3 py-1.5 bg-gradient-to-r from-amber-500/40 to-orange-500/40 backdrop-blur-sm rounded-full text-xs font-bold text-white border border-white/20 shadow-xl">
                          ⭐ Best Seller
                        </span>
                      </div>

                      {/* Main Content */}
                      <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-4">
                        {/* Price Section */}
                        <div className="space-y-1">
                          <p className="text-xs text-white/50 uppercase tracking-[0.2em]">Starting from</p>
                          <div className="flex items-baseline gap-3">
                            <span className="text-3xl md:text-4xl font-black bg-gradient-to-r from-white via-indigo-100 to-purple-100 bg-clip-text text-transparent">
                              EGP 2,999
                            </span>
                            <span className="text-sm text-white/40 line-through">EGP 4,999</span>
                          </div>
                        </div>

                        {/* Rating Section */}
                        <div className="flex sm:flex-col items-center sm:items-end gap-3 sm:gap-1">
                          <div className="flex items-center gap-1">
                            <div className="flex text-amber-400">
                              <Icons.Star />
                              <Icons.Star />
                              <Icons.Star />
                              <Icons.Star />
                              <Icons.Star />
                            </div>
                            <span className="ml-1 text-lg font-bold text-white">4.9</span>
                          </div>
                          <div className="flex items-center gap-2 text-xs">
                            <span className="text-white/60">2,345 reviews</span>
                            <span className="w-1 h-1 bg-white/30 rounded-full" />
                            <span className="flex items-center gap-1.5">
                              <span className="w-1.5 h-1.5 bg-green-500 rounded-full animate-pulse" />
                              <span className="text-green-400 font-medium">In Stock</span>
                            </span>
                          </div>
                        </div>
                      </div>

                      {/* Wishlist Button */}
                      <button className="absolute top-6 right-6 w-10 h-10 bg-black/30 backdrop-blur-md rounded-full flex items-center justify-center border border-white/20 hover:bg-white/20 transition-all duration-500 hover:scale-110 group/btn">
                        <Icons.Heart className="w-5 h-5 text-white group-hover/btn:text-rose-500 transition-colors duration-500" />
                      </button>
                    </div>
                  </div>

                  {/* 3D Shadow Effect */}
                  <div className="absolute -bottom-10 left-1/2 transform -translate-x-1/2 w-3/4 h-8 bg-gradient-to-r from-indigo-600/30 via-purple-600/30 to-pink-600/30 rounded-full blur-2xl opacity-50 group-hover:opacity-70 transition-opacity duration-700" />
                  
                  {/* Decorative Orbital Rings */}
                  <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[120%] h-[120%] border border-white/10 rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-1000 animate-spin-slow" />
                  <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[140%] h-[140%] border border-white/5 rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-1000 animate-spin-slower" />
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Scroll Indicator */}
        <div className="absolute bottom-10 left-1/2 transform -translate-x-1/2">
          <div className="flex flex-col items-center space-y-3">
            <span className="text-white/50 text-xs tracking-widest uppercase">Scroll</span>
            <div className="w-6 h-10 border-2 border-white/30 rounded-full flex justify-center backdrop-blur-sm">
              <div className="w-1.5 h-1.5 bg-white rounded-full mt-2 animate-scroll" />
            </div>
          </div>
        </div>
      </section>

      {/* Featured Products Section - Premium Grid */}
      <section 
        id="featured-section"
        className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-32"
      >
        {/* Background Effects */}
        <div className="absolute inset-0 bg-gradient-to-b from-transparent via-indigo-50/30 to-transparent dark:via-indigo-950/20" />
        <div className="absolute top-0 right-0 w-96 h-96 bg-purple-200 dark:bg-purple-900/20 rounded-full blur-3xl opacity-30" />
        <div className="absolute bottom-0 left-0 w-96 h-96 bg-pink-200 dark:bg-pink-900/20 rounded-full blur-3xl opacity-30" />
        
        <div className="relative">
          {/* Section Header */}
          <div className={`flex flex-col md:flex-row justify-between items-start md:items-center mb-16 transition-all duration-700 ${isVisible.featured ? 'translate-y-0 opacity-100' : 'translate-y-10 opacity-0'}`}>
            <div>
              <div className="inline-flex items-center gap-3 px-4 py-2 bg-gradient-to-r from-indigo-100 to-purple-100 dark:from-indigo-900/30 dark:to-purple-900/30 rounded-full text-indigo-700 dark:text-indigo-300 text-sm font-medium mb-4">
                <Icons.Sparkles />
                <span>Curated Collection</span>
              </div>
              <h2 className="text-4xl md:text-5xl font-bold text-gray-900 dark:text-white mb-4">
                Featured Products
              </h2>
              <p className="text-xl text-gray-600 dark:text-gray-400">
                Hand-picked by our AI for your lifestyle
              </p>
            </div>
            
            <button
              onClick={() => navigate('/shop')}
              className="group mt-4 md:mt-0 inline-flex items-center gap-3 px-6 py-3 bg-gradient-to-r from-indigo-50 to-purple-50 dark:from-indigo-950 dark:to-purple-950 rounded-2xl text-indigo-600 dark:text-indigo-400 font-semibold hover:from-indigo-100 hover:to-purple-100 transition-all duration-500 hover:translate-x-1"
            >
              <span>View All Products</span>
              <Icons.ArrowLongRight />
            </button>
          </div>
          
          {/* Products Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {dummyProducts.map((product, index) => (
              <div
                key={product.id}
                className={`group transition-all duration-700 hover:-translate-y-2 ${
                  isVisible.featured ? 'translate-y-0 opacity-100' : 'translate-y-10 opacity-0'
                }`}
                style={{ transitionDelay: `${index * 100}ms` }}
                onClick={() => navigate(`/product/${product.id}`)}
              >
                <div className="relative bg-white dark:bg-gray-900 rounded-3xl shadow-lg hover:shadow-2xl transition-all duration-500 border border-gray-100 dark:border-gray-800 overflow-hidden cursor-pointer">
                  <ProductCard product={product} />
                </div>
              </div>
            ))}
          </div>

          {/* Trust Badges */}
          <div className="mt-20 grid grid-cols-2 md:grid-cols-4 gap-6">
            {[
              { icon: Icons.Truck, title: 'Free Shipping', desc: 'On orders over EGP 1000', gradient: 'from-blue-500 to-cyan-500' },
              { icon: Icons.Lightning, title: 'Fast Delivery', desc: '2-5 business days', gradient: 'from-purple-500 to-pink-500' },
              { icon: Icons.Lock, title: 'Secure Payment', desc: '100% encrypted', gradient: 'from-green-500 to-emerald-500' },
              { icon: Icons.Heart, title: 'Free Returns', desc: '30-day guarantee', gradient: 'from-orange-500 to-red-500' }
            ].map((badge, index) => (
              <div key={index} className="group text-center p-6 bg-gray-50 dark:bg-gray-900/50 rounded-2xl hover:bg-white dark:hover:bg-gray-900 transition-all duration-500 hover:shadow-xl">
                <div className={`inline-flex p-4 bg-gradient-to-r ${badge.gradient} rounded-2xl text-white shadow-lg mb-4 transform group-hover:scale-110 transition-transform duration-500`}>
                  <badge.icon />
                </div>
                <h4 className="font-bold text-gray-900 dark:text-white mb-1">{badge.title}</h4>
                <p className="text-sm text-gray-600 dark:text-gray-400">{badge.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Premium Features Section - Revolutionary Design 2026 */}
      <section 
        id="features-section"
        className="relative py-40 overflow-hidden"
        style={{
          background: 'radial-gradient(circle at 20% 30%, rgba(79, 70, 229, 0.15) 0%, transparent 50%), radial-gradient(circle at 80% 70%, rgba(168, 85, 247, 0.15) 0%, transparent 50%), radial-gradient(circle at 40% 80%, rgba(236, 72, 153, 0.15) 0%, transparent 50%), #030712'
        }}
      >
        {/* Advanced Background Layers - برا الـ container */}
        <div className="absolute inset-0">
          {/* Star Field */}
          <div className="absolute inset-0">
            {[...Array(100)].map((_, i) => (
              <div
                key={i}
                className="absolute w-0.5 h-0.5 bg-white rounded-full animate-twinkle"
                style={{
                  top: `${Math.random() * 100}%`,
                  left: `${Math.random() * 100}%`,
                  animationDelay: `${Math.random() * 5}s`,
                  animationDuration: `${Math.random() * 5 + 3}s`,
                  opacity: Math.random() * 0.5 + 0.2
                }}
              />
            ))}
          </div>

          {/* Glowing Orbs */}
          <div className="absolute top-0 -left-20 w-[600px] h-[600px] bg-indigo-600 rounded-full mix-blend-multiply filter blur-[128px] opacity-10 animate-pulse-slow" />
          <div className="absolute bottom-0 -right-20 w-[600px] h-[600px] bg-purple-600 rounded-full mix-blend-multiply filter blur-[128px] opacity-10 animate-pulse-slow animation-delay-2000" />
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-pink-600 rounded-full mix-blend-multiply filter blur-[128px] opacity-5 animate-pulse-slow animation-delay-4000" />

          {/* 3D Grid */}
          <div className="absolute inset-0 bg-[linear-gradient(to_right,#ffffff0d_1px,transparent_1px),linear-gradient(to_bottom,#ffffff0d_1px,transparent_1px)] bg-[size:50px_50px] [mask-image:radial-gradient(ellipse_80%_50%_at_50%_50%,black_70%,transparent_100%)]" />
        </div>

        {/* المحتوى الرئيسي - داخل container منفصل */}
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Section Header - 3D Effect */}
          <div className={`relative transition-all duration-1000 transform ${isVisible.features ? 'translate-y-0 opacity-100 scale-100' : 'translate-y-20 opacity-0 scale-95'}`}>
            <div className="absolute -top-20 left-1/2 -translate-x-1/2 w-[400px] h-[400px] bg-gradient-to-r from-indigo-600/20 via-purple-600/20 to-pink-600/20 rounded-full blur-3xl animate-pulse-slow" />
            
            <div className="relative text-center mb-24">
              {/* Premium Badge */}
              <div className="inline-flex items-center gap-3 px-6 py-3 bg-white/5 backdrop-blur-2xl rounded-full border border-white/10 shadow-[0_8px_32px_rgba(0,0,0,0.4)] mb-8 group hover:border-white/20 transition-all duration-500">
                <span className="relative flex h-2.5 w-2.5">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-indigo-400 opacity-75" />
                  <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-indigo-500" />
                </span>
                <span className="text-sm font-medium bg-gradient-to-r from-indigo-200 via-purple-200 to-pink-200 bg-clip-text text-transparent tracking-wider">
                  ✦ SHOPTOMA PREMIUM ✦
                </span>
              </div>

              {/* Main Title */}
              <div className="relative perspective-1000">
                <h2 className="text-6xl md:text-7xl lg:text-8xl font-black mb-6">
                  <span className="block transform-gpu animate-float-3d">
                    <span className="bg-gradient-to-r from-white via-gray-200 to-gray-400 bg-clip-text text-transparent drop-shadow-2xl">
                      Why
                    </span>
                    <span className="bg-gradient-to-r from-indigo-400 via-purple-400 to-pink-400 bg-clip-text text-transparent drop-shadow-2xl ml-4">
                      ShopToMa?
                    </span>
                  </span>
                </h2>
              </div>

              {/* Description with Glow Effects */}
              <div className="relative max-w-3xl mx-auto">
                <p className="text-xl md:text-2xl text-white leading-relaxed">
                  <span className="relative inline-block">
                    <span className="absolute -inset-1 bg-gradient-to-r from-indigo-500/20 to-purple-500/20 rounded-lg blur" />
                    <span className="relative text-white font-semibold">Experience</span>
                  </span>{' '}
                  shopping reimagined with{' '}
                  <span className="relative inline-block">
                    <span className="absolute -inset-1 bg-gradient-to-r from-purple-500/20 to-pink-500/20 rounded-lg blur" />
                    <span className="relative text-white font-semibold">cutting-edge technology</span>
                  </span>
                </p>
                
                {/* Animated Decorative Lines */}
                <div className="flex justify-center gap-2 mt-8">
                  <div className="w-16 h-1 bg-gradient-to-r from-indigo-500 to-purple-500 rounded-full animate-pulse-slow" />
                  <div className="w-16 h-1 bg-gradient-to-r from-purple-500 to-pink-500 rounded-full animate-pulse-slow animation-delay-200" />
                  <div className="w-16 h-1 bg-gradient-to-r from-pink-500 to-indigo-500 rounded-full animate-pulse-slow animation-delay-400" />
                </div>
              </div>
            </div>
          </div>

          {/* Features Grid - Holographic Cards */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 perspective-2000">
            {[
              {
                icon: Icons.Lightning,
                title: 'Lightning Delivery',
                description: 'Free delivery in 2-5 days',
                gradient: 'from-blue-500 via-cyan-500 to-teal-500',
                bgGradient: 'from-blue-600/20 via-cyan-600/20 to-teal-600/20',
                borderGradient: 'from-blue-500 via-cyan-500 to-teal-500',
                stats: [
                  { label: 'Speed', value: '2-5 days', color: 'from-blue-400 to-cyan-400' },
                  { label: 'Coverage', value: 'Global', color: 'from-cyan-400 to-teal-400' }
                ],
                badge: 'Fastest 2024',
                badgeColor: 'from-blue-500 to-cyan-500'
              },
              {
                icon: Icons.Lock,
                title: 'Blockchain Secure',
                description: '100% encrypted payments',
                gradient: 'from-purple-500 via-pink-500 to-rose-500',
                bgGradient: 'from-purple-600/20 via-pink-600/20 to-rose-600/20',
                borderGradient: 'from-purple-500 via-pink-500 to-rose-500',
                stats: [
                  { label: 'Encryption', value: '256-bit', color: 'from-purple-400 to-pink-400' },
                  { label: 'Trust', value: '100%', color: 'from-pink-400 to-rose-400' }
                ],
                badge: 'Military Grade',
                badgeColor: 'from-purple-500 to-pink-500'
              },
              {
                icon: Icons.Sparkles,
                title: 'AI Recommendations',
                description: 'Personalized just for you',
                gradient: 'from-green-400 via-emerald-500 to-teal-500',
                bgGradient: 'from-green-600/20 via-emerald-600/20 to-teal-600/20',
                borderGradient: 'from-green-400 via-emerald-500 to-teal-500',
                stats: [
                  { label: 'Accuracy', value: '99.9%', color: 'from-green-400 to-emerald-400' },
                  { label: 'Personalized', value: 'AI Smart', color: 'from-emerald-400 to-teal-400' }
                ],
                badge: 'Smart AI',
                badgeColor: 'from-green-500 to-emerald-500'
              },
              {
                icon: Icons.Diamond,
                title: 'Premium Quality',
                description: 'Curated luxury items',
                gradient: 'from-yellow-400 via-amber-500 to-orange-500',
                bgGradient: 'from-yellow-600/20 via-amber-600/20 to-orange-600/20',
                borderGradient: 'from-yellow-400 via-amber-500 to-orange-500',
                stats: [
                  { label: 'Authentic', value: '100%', color: 'from-yellow-400 to-amber-400' },
                  { label: 'Curated', value: 'Luxury', color: 'from-amber-400 to-orange-400' }
                ],
                badge: 'Luxury',
                badgeColor: 'from-yellow-500 to-orange-500'
              }
            ].map((feature, index) => (
              <div
                key={index}
                className={`group relative transition-all duration-1000 transform-gpu ${
                  isVisible.features ? 'translate-y-0 opacity-100 rotate-0 scale-100' : 'translate-y-32 opacity-0 rotate-3 scale-90'
                }`}
                style={{ 
                  transitionDelay: `${index * 150}ms`,
                  transformStyle: 'preserve-3d'
                }}
              >
                {/* 3D Card Container */}
                <div className="relative h-full transform-gpu transition-all duration-700 group-hover:translate-z-20 group-hover:rotate-y-2 group-hover:-translate-y-4" style={{ transformStyle: 'preserve-3d' }}>
                  
                  {/* Outer Glow */}
                  <div className={`absolute -inset-1 bg-gradient-to-r ${feature.borderGradient} rounded-3xl blur-xl opacity-0 group-hover:opacity-30 transition-opacity duration-700 animate-gradient-xy`} />
                  
                  {/* Gradient Border */}
                  <div className={`absolute -inset-0.5 bg-gradient-to-r ${feature.borderGradient} rounded-3xl opacity-0 group-hover:opacity-50 transition-opacity duration-700`} />
                  
                  {/* Main Card */}
                  <div className="relative h-full bg-gradient-to-br from-gray-900/95 via-gray-900/90 to-black/95 backdrop-blur-2xl rounded-3xl p-8 border border-white/10 group-hover:border-white/20 shadow-2xl overflow-hidden">
                    
                    {/* Hover Gradient Background */}
                    <div className={`absolute inset-0 bg-gradient-to-br ${feature.bgGradient} opacity-0 group-hover:opacity-100 transition-opacity duration-700`} />
                    
                    {/* Holographic Effect */}
                    <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-700">
                      <div className={`absolute top-0 -left-4 w-24 h-24 bg-gradient-to-br ${feature.gradient} rounded-full blur-3xl`} />
                      <div className={`absolute bottom-0 -right-4 w-32 h-32 bg-gradient-to-br ${feature.gradient} rounded-full blur-3xl`} />
                    </div>

                    {/* Animated Light Lines */}
                    <div className="absolute top-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-white/20 to-transparent transform -translate-x-full group-hover:translate-x-full transition-transform duration-1000" />
                    <div className="absolute bottom-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-white/20 to-transparent transform translate-x-full group-hover:-translate-x-full transition-transform duration-1000" />

                    <div className="relative z-10">
                      {/* Feature Badge */}
                      <span className={`absolute -top-3 -right-3 px-4 py-1.5 bg-gradient-to-r ${feature.badgeColor} text-white text-xs font-bold rounded-full shadow-lg transform group-hover:scale-110 group-hover:rotate-3 transition-all duration-500`}>
                        {feature.badge}
                      </span>

                      {/* 3D Icon Container */}
                      <div className="relative mb-8 transform-gpu group-hover:translate-z-10" style={{ transformStyle: 'preserve-3d' }}>
                        <div className={`absolute inset-0 bg-gradient-to-r ${feature.gradient} rounded-3xl blur-2xl opacity-50 group-hover:opacity-75 transition-opacity duration-700 animate-pulse-slow`} />
                        
                        <div className={`relative w-20 h-20 bg-gradient-to-br ${feature.gradient} rounded-3xl flex items-center justify-center text-white shadow-2xl transform group-hover:scale-110 group-hover:rotate-12 transition-all duration-700 border border-white/20`}>
                          <feature.icon />
                        </div>

                        <div className={`absolute -inset-2 bg-gradient-to-r ${feature.gradient} rounded-3xl opacity-0 group-hover:opacity-30 blur-xl animate-ping-slow`} />
                      </div>

                      {/* Content */}
                      <div className="space-y-6">
                        <div>
                          <h3 className="text-2xl font-bold text-white mb-3 group-hover:translate-x-2 transition-transform duration-500">
                            {feature.title}
                          </h3>
                          <p className="text-gray-400 text-base leading-relaxed group-hover:text-gray-300 transition-colors duration-500">
                            {feature.description}
                          </p>
                        </div>

                        {/* Stats Grid */}
                        <div className="grid grid-cols-2 gap-4 pt-6 border-t border-white/10 group-hover:border-white/20 transition-colors duration-500">
                          {feature.stats.map((stat, idx) => (
                            <div key={idx} className="space-y-1">
                              <span className="text-xs text-gray-500 group-hover:text-gray-400 transition-colors duration-500">
                                {stat.label}
                              </span>
                              <div className="flex items-center gap-2">
                                <div className={`w-1.5 h-1.5 bg-gradient-to-r ${stat.color} rounded-full animate-pulse`} />
                                <span className={`text-sm font-semibold bg-gradient-to-r ${stat.color} bg-clip-text text-transparent`}>
                                  {stat.value}
                                </span>
                              </div>
                            </div>
                          ))}
                        </div>

                        {/* Interactive Button */}
                        <button 
                          onClick={() => navigate('/shop')}
                          className="w-full group/btn relative overflow-hidden rounded-xl p-px"
                        >
                          <span className={`absolute inset-[-100%] bg-gradient-to-r ${feature.gradient} animate-gradient-slow`} />
                          <span className="relative block px-6 py-3 bg-gray-950/90 backdrop-blur-sm rounded-xl text-sm font-medium text-white group-hover/btn:bg-transparent transition-all duration-500">
                            <span className="flex items-center justify-center gap-2">
                              Learn More
                              <Icons.ArrowLongRight />
                            </span>
                          </span>
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Stats Counter Section */}
          <div className="relative mt-32">
            <div className="absolute inset-0 bg-gradient-to-r from-indigo-500/10 via-purple-500/10 to-pink-500/10 blur-3xl" />
            
            <div className="relative grid grid-cols-2 md:grid-cols-4 gap-8 p-12 bg-white/5 backdrop-blur-2xl rounded-3xl border border-white/10">
              {[
                { value: '50K+', label: 'Happy Customers', gradient: 'from-blue-400 to-cyan-400' },
                { value: '10K+', label: 'Products', gradient: 'from-purple-400 to-pink-400' },
                { value: '99.9%', label: 'Satisfaction', gradient: 'from-green-400 to-emerald-400' },
                { value: '24/7', label: 'Support', gradient: 'from-yellow-400 to-orange-400' }
              ].map((counter, index) => (
                <div key={index} className="text-center group">
                  <div className={`text-4xl md:text-5xl font-black bg-gradient-to-r ${counter.gradient} bg-clip-text text-transparent mb-2 group-hover:scale-110 transition-transform duration-500`}>
                    {counter.value}
                  </div>
                  <div className="text-gray-400 text-sm group-hover:text-gray-300 transition-colors duration-500">
                    {counter.label}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default Home;