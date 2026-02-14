import { Link } from 'react-router-dom';

// ========== أيقونات SVG حقيقية (بدون مكتبات خارجية) ==========
const Icons = {
  MapPin: () => (
    <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
    </svg>
  ),
  Phone: () => (
    <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M2.25 6.75c0 8.284 6.716 15 15 15h2.25a2.25 2.25 0 002.25-2.25v-1.372c0-.516-.351-.966-.852-1.091l-4.423-1.106c-.44-.11-.902.055-1.173.417l-.97 1.293c-.282.376-.769.542-1.21.38a12.035 12.035 0 01-7.143-7.143c-.162-.441.004-.928.38-1.21l1.293-.97c.363-.271.527-.734.417-1.173L6.963 3.102a1.125 1.125 0 00-1.091-.852H4.5A2.25 2.25 0 002.25 4.5v2.25z" />
    </svg>
  ),
  Envelope: () => (
    <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M21.75 6.75v10.5a2.25 2.25 0 01-2.25 2.25h-15a2.25 2.25 0 01-2.25-2.25V6.75m19.5 0A2.25 2.25 0 0019.5 4.5h-15a2.25 2.25 0 00-2.25 2.25m19.5 0v.243a2.25 2.25 0 01-1.07 1.916l-7.5 4.615a2.25 2.25 0 01-2.36 0L3.57 8.91a2.25 2.25 0 01-1.07-1.916V6.75" />
    </svg>
  ),
  CreditCard: () => (
    <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M2.25 8.25h19.5M2.25 9h19.5m-16.5 5.25h6m-6 2.25h3m-3.75 3h15a2.25 2.25 0 002.25-2.25V6.75A2.25 2.25 0 0019.5 4.5h-15a2.25 2.25 0 00-2.25 2.25v10.5A2.25 2.25 0 004.5 19.5z" />
    </svg>
  ),
  Facebook: () => (
    <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
      <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z" />
    </svg>
  ),
  Twitter: () => (
    <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
      <path d="M23.953 4.57a10 10 0 01-2.825.775 4.958 4.958 0 002.163-2.723c-.951.555-2.005.959-3.127 1.184a4.92 4.92 0 00-8.384 4.482C7.69 8.095 4.067 6.13 1.64 3.162a4.822 4.822 0 00-.666 2.475c0 1.71.87 3.213 2.188 4.096a4.904 4.904 0 01-2.228-.616v.06a4.923 4.923 0 003.946 4.827 4.996 4.996 0 01-2.212.085 4.936 4.936 0 004.604 3.417 9.867 9.867 0 01-6.102 2.104c-.39 0-.779-.023-1.17-.067a13.995 13.995 0 0021.82-12.217c0-.209-.005-.42-.015-.629.961-.689 1.8-1.56 2.46-2.548l-.047-.02z" />
    </svg>
  ),
  Instagram: () => (
    <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
      <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zM5.838 12a6.162 6.162 0 1112.324 0 6.162 6.162 0 01-12.324 0zM12 16a4 4 0 110-8 4 4 0 010 8zm4.965-10.405a1.44 1.44 0 112.881.002 1.44 1.44 0 01-2.881-.002z" />
    </svg>
  ),
  Youtube: () => (
    <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
      <path d="M23.498 6.186a3.016 3.016 0 00-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 00.502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 002.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 002.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z" />
    </svg>
  ),
  Visa: () => (
    <svg className="w-8 h-5" viewBox="0 0 48 16" fill="none" xmlns="http://www.w3.org/2000/svg">
      <path d="M17.6 3.2L13.2 12.8H10.4L8 5.2C7.9 4.8 7.7 4.4 7.4 4.2C6.9 3.8 6.2 3.5 5.4 3.3L5.5 2.4H10.3C10.9 2.4 11.3 2.8 11.4 3.3L12.6 9.5L15 2.4H17.6V3.2ZM21.1 2.4H20.1C19.5 2.4 19 2.7 18.8 3.2L15.2 12.8H18L18.5 11.2H22.2L22.5 12.8H25L22.7 2.8C22.5 2.4 22 2.4 21.1 2.4ZM19.5 9L20.9 5L21.8 9H19.5ZM32.8 9.6C32.8 11.8 31.1 12.9 28.8 12.9C27.2 12.9 25.9 12.3 25.3 11.1L26.9 10.4C27.3 11.1 28 11.5 28.9 11.5C29.9 11.5 30.6 11 30.6 10.2C30.6 9.6 30.1 9.2 28.9 8.8C27.4 8.3 26 7.6 26 5.9C26 4.2 27.5 3 29.6 3C31 3 32.1 3.5 32.8 4.6L31.2 5.5C30.8 4.9 30.2 4.6 29.5 4.6C28.7 4.6 28.1 5 28.1 5.7C28.1 6.3 28.7 6.7 29.9 7.1C31.5 7.6 32.8 8.3 32.8 9.6ZM41.1 2.4H38.5L36.1 12.8H38.7L41.1 2.4ZM35.2 2.4H32L31.9 2.8C34 3.2 35.4 4.3 35.9 6.1L35.2 2.4ZM45.5 2.4H43.6L40.6 12.8H43.3L45.5 2.4ZM47.5 2.4H44.9L42.5 12.8H45.1L47.5 2.4Z" fill="currentColor"/>
    </svg>
  ),
  Mastercard: () => (
    <svg className="w-8 h-5" viewBox="0 0 48 16" fill="none" xmlns="http://www.w3.org/2000/svg">
      <circle cx="16" cy="8" r="5" fill="currentColor" className="text-red-500"/>
      <circle cx="24" cy="8" r="5" fill="currentColor" className="text-yellow-500"/>
      <path d="M20 10.5C21.3 11.7 23 12.5 25 12.5C28.9 12.5 32 9.4 32 5.5C32 1.6 28.9 -1.5 25 -1.5C23 -1.5 21.3 -0.7 20 0.5C18.7 -0.7 17 -1.5 15 -1.5C11.1 -1.5 8 1.6 8 5.5C8 9.4 11.1 12.5 15 12.5C17 12.5 18.7 11.7 20 10.5Z" fill="currentColor" className="text-purple-600"/>
    </svg>
  ),
  Paypal: () => (
    <svg className="w-8 h-5" viewBox="0 0 48 16" fill="none" xmlns="http://www.w3.org/2000/svg">
      <path d="M9.5 2.4H6.3L3.9 12.8H6.5L7.2 9.8H9.8C12.1 9.8 13.9 8.2 14.3 5.9C14.5 4.9 14.3 3.9 13.8 3.1C13.2 2.2 12.1 2.4 9.5 2.4ZM9.2 7.5H7.5L8.2 4.6H9.9C10.9 4.6 11.4 5 11.3 5.8C11.2 6.8 10.4 7.5 9.2 7.5ZM19.4 5.9C19.1 5.2 18.6 4.6 17.9 4.3C17.2 4 16.5 4 15.6 4H13.7L13 6.9H14.8C15.3 6.9 15.7 6.8 16.1 6.5C16.4 6.3 16.6 6 16.7 5.5H17.9C17.8 6.1 17.5 6.7 17.1 7.1C16.7 7.5 16.1 7.7 15.5 7.7H14.9L14.1 10.9H16.7L17.4 7.9H18.4C19.3 7.9 20 7.7 20.5 7.2C21 6.7 21.2 6 21.2 5.2C20.8 5.2 20.4 5.2 19.4 5.9ZM26.2 2.4H23L20.6 12.8H23.2L23.9 9.8H26.5C28.8 9.8 30.6 8.2 31 5.9C31.2 4.9 31 3.9 30.5 3.1C29.9 2.2 28.8 2.4 26.2 2.4ZM25.9 7.5H24.2L24.9 4.6H26.6C27.6 4.6 28.1 5 28 5.8C27.9 6.8 27.1 7.5 25.9 7.5ZM37.1 2.4H33.9L31.5 12.8H34.1L34.8 9.8H37.4C39.7 9.8 41.5 8.2 41.9 5.9C42.1 4.9 41.9 3.9 41.4 3.1C40.8 2.2 39.7 2.4 37.1 2.4ZM36.8 7.5H35.1L35.8 4.6H37.5C38.5 4.6 39 5 38.9 5.8C38.8 6.8 38 7.5 36.8 7.5Z" fill="currentColor"/>
    </svg>
  ),
  Amex: () => (
    <svg className="w-8 h-5" viewBox="0 0 48 16" fill="none" xmlns="http://www.w3.org/2000/svg">
      <path d="M5.5 2.4L3 12.8H5.8L6.3 10.6H8.2L8.6 12.8H11.5L9 2.4H5.5ZM6.5 5.3L7.3 8.7H5.8L6.5 5.3ZM15.5 2.4L13 12.8H15.5L18 2.4H15.5ZM22 2.4L20.5 9.6L19.2 2.4H16.5L19 12.8H21.8L24.5 2.4H22ZM31.5 2.4H28L25.5 12.8H28L29.5 5.6L31 12.8H33.5L36 2.4H33.5L32.5 9.6L31.5 2.4ZM42 8.4C42 10.1 40.7 11.2 38.5 11.2H36.5L34 2.4H37L38.5 8.7L40 2.4H43L42 8.4Z" fill="currentColor"/>
    </svg>
  ),
  Sparkles: () => (
    <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9.813 15.904L9 18.75l-.813-2.846a4.5 4.5 0 00-3.09-3.09L2.25 12l2.846-.813a4.5 4.5 0 003.09-3.09L9 5.25l.813 2.846a4.5 4.5 0 003.09 3.09L15.75 12l-2.846.813a4.5 4.5 0 00-3.09 3.09z" />
    </svg>
  ),
  ChevronRight: () => (
    <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 5l7 7-7 7" />
    </svg>
  ),
  Ship: () => (
    <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 2a3 3 0 00-3 3c0 1.5 3 5 3 5s3-3.5 3-5a3 3 0 00-3-3z" />
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M3 12h3l3-3 3 3h6a2 2 0 012 2v4a2 2 0 01-2 2H3a2 2 0 01-2-2v-4a2 2 0 012-2z" />
    </svg>
  ),
  Return: () => (
    <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 15L3 9m0 0l6-6M3 9h12a6 6 0 010 12h-3" />
    </svg>
  )
};

const Footer = () => {
  const currentYear = new Date().getFullYear();

  const quickLinks = [
    { name: 'Home', href: '/' },
    { name: 'Shop', href: '/shop' },
    { name: 'Categories', href: '/categories' },
    { name: 'Orders', href: '/my-orders' },
    { name: 'About', href: '/about' },
    { name: 'Contact', href: '/contact' },
  ];

  const customerService = [
    { name: 'FAQ', href: '/faq', icon: Icons.Sparkles },
    { name: 'Shipping', href: '/shipping', icon: Icons.Ship },
    { name: 'Returns', href: '/returns', icon: Icons.Return },
    { name: 'Contact Us', href: '/contact', icon: Icons.Envelope },
  ];

  const categories = [
    { name: 'Electronics', href: '/categories/electronics' },
    { name: 'Fashion', href: '/categories/fashion' },
    { name: 'Home & Living', href: '/categories/home-living' },
    { name: 'Sports', href: '/categories/sports' },
    { name: 'Beauty', href: '/categories/beauty' },
    { name: 'Books', href: '/categories/books' },
  ];

  const socialLinks = [
    { icon: Icons.Facebook, href: 'https://facebook.com', label: 'Facebook' },
    { icon: Icons.Twitter, href: 'https://twitter.com', label: 'Twitter' },
    { icon: Icons.Instagram, href: 'https://instagram.com', label: 'Instagram' },
    { icon: Icons.Youtube, href: 'https://youtube.com', label: 'Youtube' },
  ];

  const paymentMethods = [
    { icon: Icons.Visa, name: 'Visa' },
    { icon: Icons.Mastercard, name: 'Mastercard' },
    { icon: Icons.Paypal, name: 'PayPal' },
    { icon: Icons.Amex, name: 'Amex' },
  ];

  return (
    <footer className="relative bg-gradient-to-b from-gray-900 to-gray-950 text-gray-300 overflow-hidden">
      {/* Decorative Elements */}
      <div className="absolute inset-0">
        <div className="absolute top-0 left-0 w-full h-full bg-grid-white/[0.02] bg-[size:50px_50px]" />
        <div className="absolute top-0 right-0 w-96 h-96 bg-indigo-500 rounded-full mix-blend-multiply filter blur-3xl opacity-10 animate-pulse" />
        <div className="absolute bottom-0 left-0 w-96 h-96 bg-purple-500 rounded-full mix-blend-multiply filter blur-3xl opacity-10 animate-pulse animation-delay-2000" />
      </div>

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 lg:py-20">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-8 lg:gap-12">
          
          {/* Company Info - 4 columns */}
          <div className="lg:col-span-4 space-y-6">
            <Link 
              to="/" 
              className="inline-block group"
            >
              <h2 className="text-3xl font-bold bg-gradient-to-r from-indigo-400 via-purple-400 to-pink-400 bg-clip-text text-transparent group-hover:from-indigo-300 group-hover:via-purple-300 group-hover:to-pink-300 transition-all duration-500">
                ShopToMa
              </h2>
              <div className="h-0.5 w-0 group-hover:w-full bg-gradient-to-r from-indigo-400 to-purple-400 transition-all duration-500 mt-1" />
            </Link>
            
            <p className="text-gray-400 text-sm leading-relaxed">
              Premium e-commerce platform for modern lifestyle. 
              Bringing you the best products with cutting-edge technology since 2019.
            </p>
            
            <div className="space-y-3">
              <div className="flex items-center text-sm text-gray-400 group hover:text-white transition-colors">
                <span className="w-8 h-8 bg-gray-800/50 rounded-lg flex items-center justify-center mr-3 group-hover:bg-indigo-600/20 transition-all">
                  <Icons.MapPin />
                </span>
                <span>123 Commerce Street, Cairo, Egypt</span>
              </div>
              <div className="flex items-center text-sm text-gray-400 group hover:text-white transition-colors">
                <span className="w-8 h-8 bg-gray-800/50 rounded-lg flex items-center justify-center mr-3 group-hover:bg-indigo-600/20 transition-all">
                  <Icons.Phone />
                </span>
                <span>+20 123 456 7890</span>
              </div>
              <div className="flex items-center text-sm text-gray-400 group hover:text-white transition-colors">
                <span className="w-8 h-8 bg-gray-800/50 rounded-lg flex items-center justify-center mr-3 group-hover:bg-indigo-600/20 transition-all">
                  <Icons.Envelope />
                </span>
                <span>support@shoptona.com</span>
              </div>
            </div>
          </div>

          {/* Quick Links - 2 columns */}
          <div className="lg:col-span-2">
            <h3 className="text-black font-bold text-lg mb-6 flex items-center">
              <span className="w-8 h-0.5 bg-gradient-to-r from-indigo-400 to-purple-400 mr-3" />
              Quick Links
            </h3>
            <ul className="space-y-3">
              {quickLinks.map((link) => (
                <li key={link.name}>
                  <Link 
                    to={link.href}
                    className="flex items-center text-gray-400 hover:text-white transition-colors text-sm group"
                  >
                    <span className="mr-2 opacity-0 group-hover:opacity-100 transition-opacity">
                      <Icons.ChevronRight />
                    </span>
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Customer Service & Categories - 3 columns */}
          <div className="lg:col-span-3">
            <div className="grid grid-cols-2 gap-6">
              {/* Customer Service */}
              <div>
                <h3 className="text-black font-bold text-lg mb-6 flex items-center">
                  <span className="w-8 h-0.5 bg-gradient-to-r from-indigo-400 to-purple-400 mr-3" />
                  Help
                </h3>
                <ul className="space-y-4">
                  {customerService.map((item) => (
                    <li key={item.name}>
                      <Link 
                        to={item.href}
                        className="flex items-center text-gray-400 hover:text-white transition-colors text-sm group"
                      >
                        <span className="w-6 h-6 bg-gray-800/50 rounded-lg flex items-center justify-center mr-2 group-hover:bg-indigo-600/20 transition-all">
                          <item.icon />
                        </span>
                        {item.name}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Categories */}
              <div>
                <h3 className="text-black font-bold text-lg mb-6 flex items-center">
                  <span className="w-8 h-0.5 bg-gradient-to-r from-indigo-400 to-purple-400 mr-3" />
                  Shop
                </h3>
                <ul className="space-y-3">
                  {categories.slice(0, 4).map((category) => (
                    <li key={category.name}>
                      <Link 
                        to={category.href}
                        className="flex items-center text-gray-400 hover:text-white transition-colors text-sm group"
                      >
                        <span className="mr-2 opacity-0 group-hover:opacity-100 transition-opacity">
                          <Icons.ChevronRight />
                        </span>
                        {category.name}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>

          {/* Newsletter & Social - 3 columns */}
          <div className="lg:col-span-3">
            <h3 className="text-black font-bold text-lg mb-6 flex items-center">
              <span className="w-8 h-0.5 bg-gradient-to-r from-indigo-400 to-purple-400 mr-3" />
              Stay Connected
            </h3>
            
            <p className="text-sm text-gray-400 mb-4">
              Subscribe to get special offers, free giveaways, and exclusive deals.
            </p>
            
            <form className="mb-6" onSubmit={(e) => e.preventDefault()}>
              <div className="flex flex-col sm:flex-row gap-3">
                <div className="flex-1 relative">
                  <span className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-500">
                    <Icons.Envelope />
                  </span>
                  <input
                    type="email"
                    placeholder="Your email address"
                    className="w-full pl-10 pr-4 py-3 bg-gray-800/50 border border-gray-700 rounded-xl text-sm text-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent transition-all"
                  />
                </div>
                <button className="group relative px-6 py-3 bg-gradient-to-r from-indigo-600 to-purple-600 text-white text-sm font-medium rounded-xl hover:from-indigo-700 hover:to-purple-700 transition-all duration-500 shadow-lg hover:shadow-indigo-500/25 overflow-hidden">
                  <span className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-700" />
                  Subscribe
                </button>
              </div>
            </form>

            <div>
              <h4 className="text-black text-sm font-medium mb-4">Follow Us</h4>
              <div className="flex space-x-3">
                {socialLinks.map((social) => (
                  <a
                    key={social.label}
                    href={social.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-10 h-10 bg-gray-800/50 rounded-xl flex items-center justify-center text-gray-400 hover:text-white hover:bg-indigo-600 transition-all duration-500 transform hover:scale-110 border border-gray-700 hover:border-transparent"
                    aria-label={social.label}
                  >
                    <social.icon />
                  </a>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="mt-16 pt-8 border-t border-gray-800">
          <div className="flex flex-col lg:flex-row justify-between items-center gap-6">
            {/* Payment Methods */}
            <div className="flex items-center gap-4">
              <span className="text-sm text-gray-400">We Accept:</span>
              <div className="flex items-center gap-2">
                {paymentMethods.map((method) => (
                  <div 
                    key={method.name}
                    className="px-3 py-2 bg-gray-800/50 rounded-lg border border-gray-700 hover:border-gray-600 transition-all group"
                  >
                    <span className="text-gray-400 group-hover:text-white transition-colors">
                      <method.icon />
                    </span>
                  </div>
                ))}
              </div>
            </div>

            {/* Legal Links */}
            <div className="flex flex-wrap items-center justify-center gap-4 text-xs">
              <Link to="/privacy" className="text-gray-500 hover:text-white transition-colors">
                Privacy Policy
              </Link>
              <span className="text-gray-700">•</span>
              <Link to="/terms" className="text-gray-500 hover:text-white transition-colors">
                Terms of Service
              </Link>
              <span className="text-gray-700">•</span>
              <Link to="/shipping" className="text-gray-500 hover:text-white transition-colors">
                Shipping
              </Link>
              <span className="text-gray-700">•</span>
              <Link to="/returns" className="text-gray-500 hover:text-white transition-colors">
                Returns
              </Link>
            </div>

            {/* Copyright */}
            <div className="text-sm text-gray-500">
              © {currentYear} ShopToMa. All rights reserved.
            </div>
          </div>

          {/* Made with love */}
          <div className="mt-6 text-center">
            <p className="text-xs text-gray-600">
              Made with <span className="text-red-500 mx-1">❤</span> in Egypt for global shoppers
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;