// Orders.jsx - مع إضافة زر الحجز (Book)
import { useState, useEffect } from 'react';
import Navbar from '../../components/interface/Navbar';
import Footer from '../../components/interface/Footer';
import { Link } from 'react-router-dom';

// ========== أيقونات SVG حقيقية ==========
const Icons = {
  ShoppingBag: () => (
    <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z" />
    </svg>
  ),
  Cube: () => (
    <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M20 7l-8-4-8 4m16 0l-8 4m8-4v10l-8 4m0-10L4 7m8 4v10M4 7v10l8 4" />
    </svg>
  ),
  Truck: () => (
    <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 17a2 2 0 11-4 0 2 2 0 014 0zM19 17a2 2 0 11-4 0 2 2 0 014 0z" />
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M13 16V6a1 1 0 00-1-1H4a1 1 0 00-1 1v10a1 1 0 001 1h1m8-1a1 1 0 01-1 1H9m4-1V8a1 1 0 011-1h2.586a1 1 0 01.707.293l3.414 3.414a1 1 0 01.293.707V16a1 1 0 01-1 1h-1m-6-1a1 1 0 001 1h1M5 17a2 2 0 104 0m-4 0a2 2 0 114 0m6 0a2 2 0 104 0m-4 0a2 2 0 114 0" />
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
  Clock: () => (
    <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
    </svg>
  ),
  XCircle: () => (
    <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M10 14l2-2m0 0l2-2m-2 2l-2-2m2 2l2 2m7-2a9 9 0 11-18 0 9 9 0 0118 0z" />
    </svg>
  ),
  ChevronRight: () => (
    <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 5l7 7-7 7" />
    </svg>
  ),
  MapPin: () => (
    <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
    </svg>
  ),
  CreditCard: () => (
    <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M3 10h18M7 15h1m4 0h1m-7 4h12a3 3 0 003-3V8a3 3 0 00-3-3H6a3 3 0 00-3 3v8a3 3 0 003 3z" />
    </svg>
  ),
  DocumentText: () => (
    <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
    </svg>
  ),
  ArrowPath: () => (
    <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M16.023 9.348h4.992v-.001M2.985 19.644v-4.992m0 0h4.992m-4.993 0l3.181 3.183a8.25 8.25 0 0013.803-3.7M4.031 9.865a8.25 8.25 0 0113.803-3.7l3.181 3.182m0-4.991v4.99" />
    </svg>
  ),
  Calendar: () => (
    <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M6.75 3v2.25M17.25 3v2.25M3 18.75V7.5a2.25 2.25 0 012.25-2.25h13.5A2.25 2.25 0 0121 7.5v11.25m-18 0A2.25 2.25 0 005.25 21h13.5A2.25 2.25 0 0021 18.75m-18 0v-7.5A2.25 2.25 0 015.25 9h13.5A2.25 2.25 0 0121 11.25v7.5" />
    </svg>
  ),
  Sparkles: () => (
    <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9.813 15.904L9 18.75l-.813-2.846a4.5 4.5 0 00-3.09-3.09L2.25 12l2.846-.813a4.5 4.5 0 003.09-3.09L9 5.25l.813 2.846a4.5 4.5 0 003.09 3.09L15.75 12l-2.846.813a4.5 4.5 0 00-3.09 3.09z" />
    </svg>
  ),
  Package: () => (
    <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M21 10.5h.375c.621 0 1.125.504 1.125 1.125v2.25c0 .621-.504 1.125-1.125 1.125H21M4.5 10.5H18V15H4.5v-4.5zM3.75 18h15.75a2.25 2.25 0 002.25-2.25v-4.5a2.25 2.25 0 00-2.25-2.25H3.75A2.25 2.25 0 001.5 11.25v4.5A2.25 2.25 0 003.75 18z" />
    </svg>
  ),
  Star: () => (
    <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20">
      <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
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
  BookOpen: () => (
    <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 6.042A8.967 8.967 0 006 3.75c-1.052 0-2.062.18-3 .512v14.25A8.987 8.987 0 016 18c2.305 0 4.408.867 6 2.292m0-14.25a8.966 8.966 0 016-2.292c1.052 0 2.062.18 3 .512v14.25A8.987 8.987 0 0018 18a8.967 8.967 0 00-6 2.292m0-14.25v14.25" />
    </svg>
  ),
  Book: () => (
    <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 6.042A8.967 8.967 0 006 3.75c-1.052 0-2.062.18-3 .512v14.25A8.987 8.987 0 016 18c2.305 0 4.408.867 6 2.292m0-14.25a8.966 8.966 0 016-2.292c1.052 0 2.062.18 3 .512v14.25A8.987 8.987 0 0018 18a8.967 8.967 0 00-6 2.292m0-14.25v14.25" />
    </svg>
  )
};

const Orders = () => {
  const [selectedOrder, setSelectedOrder] = useState(null);
  const [activeFilter, setActiveFilter] = useState('all');
  const [allOrders, setAllOrders] = useState([]);

  // بيانات الطلبات العادية
  const regularOrders = [
    {
      id: '#ORD-2024-001',
      date: 'Feb 10, 2024',
      total: 3500,
      status: 'delivered',
      items: 2,
      tracking: 'TRK-123456789',
      estimated_delivery: 'Feb 12, 2024',
      delivered_date: 'Feb 11, 2024',
      payment_method: 'Credit Card',
      type: 'order',
      address: {
        street: '123 Main St',
        city: 'Cairo',
        country: 'Egypt',
        phone: '+20 123 456 7890'
      },
      products: [
        { 
          name: 'Sony WH-1000XM4', 
          quantity: 1, 
          price: 2500, 
          image: 'https://images.unsplash.com/photo-1618366712010-f4ae9c647dcb?w=600',
          returned: false
        },
        { 
          name: 'Spigen Phone Case', 
          quantity: 1, 
          price: 1000, 
          image: 'https://images.unsplash.com/photo-154187794-ac4a82091518a?w=600',
          returned: false
        }
      ]
    },
    {
      id: '#ORD-2024-002',
      date: 'Feb 9, 2024',
      total: 7200,
      status: 'shipped',
      items: 1,
      tracking: 'TRK-987654321',
      estimated_delivery: 'Feb 14, 2024',
      payment_method: 'Bank Transfer',
      type: 'order',
      address: {
        street: '456 Nile St',
        city: 'Alexandria',
        country: 'Egypt',
        phone: '+20 123 456 7891'
      },
      products: [
        { 
          name: 'Sony WH-1000XM4', 
          quantity: 1, 
          price: 7200, 
          image: 'https://images.unsplash.com/photo-1618366712010-f4ae9c647dcb?w=600',
          returned: false
        }
      ]
    },
    {
      id: '#ORD-2024-003',
      date: 'Feb 8, 2024',
      total: 4566,
      status: 'processing',
      items: 3,
      tracking: null,
      estimated_delivery: 'Feb 15, 2024',
      payment_method: 'Credit Card',
      type: 'order',
      address: {
        street: '789 Tahrir Sq',
        city: 'Cairo',
        country: 'Egypt',
        phone: '+20 123 456 7892'
      },
      products: [
        { 
          name: 'Nike Air Max 270', 
          quantity: 1, 
          price: 2800, 
          image: 'https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=600',
          returned: false
        },
        { 
          name: 'Nike Socks', 
          quantity: 2, 
          price: 1766, 
          image: 'https://images.unsplash.com/photo-1586350977771-b3b0abd50c82?w=600',
          returned: false
        }
      ]
    },
    {
      id: '#ORD-2024-004',
      date: 'Feb 7, 2024',
      total: 2800,
      status: 'cancelled',
      items: 2,
      tracking: null,
      estimated_delivery: null,
      cancelled_date: 'Feb 8, 2024',
      cancellation_reason: 'Changed mind',
      payment_method: 'Credit Card',
      type: 'order',
      address: {
        street: '321 Corniche St',
        city: 'Hurghada',
        country: 'Egypt',
        phone: '+20 123 456 7893'
      },
      products: [
        { 
          name: 'Fjallraven Backpack', 
          quantity: 1, 
          price: 1800, 
          image: 'https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=600',
          returned: true
        },
        { 
          name: 'Hydro Flask', 
          quantity: 1, 
          price: 1000, 
          image: 'https://images.unsplash.com/photo-1602143407151-7111542de6e8?w=600',
          returned: true
        }
      ]
    },
    {
      id: '#ORD-2024-005',
      date: 'Feb 5, 2024',
      total: 15999,
      status: 'delivered',
      items: 1,
      tracking: 'TRK-555555555',
      estimated_delivery: 'Feb 7, 2024',
      delivered_date: 'Feb 6, 2024',
      payment_method: 'Credit Card',
      type: 'order',
      address: {
        street: '555 Zamalek St',
        city: 'Cairo',
        country: 'Egypt',
        phone: '+20 123 456 7894'
      },
      products: [
        { 
          name: 'Dyson V15 Vacuum', 
          quantity: 1, 
          price: 15999, 
          image: 'https://images.unsplash.com/photo-1558317374-067fb5f30001?w=600',
          returned: false
        }
      ]
    }
  ];

  useEffect(() => {
    // جلب الحجوزات من localStorage
    const bookings = JSON.parse(localStorage.getItem('bookings') || '[]');
    
    // تحويل الحجوزات إلى نفس شكل الطلبات
    const bookingOrders = bookings.map(booking => ({
      id: booking.bookingId,
      date: new Date(booking.bookingDate).toLocaleDateString('en-US', { 
        month: 'short', 
        day: 'numeric', 
        year: 'numeric' 
      }),
      total: booking.coursePrice,
      status: booking.status || 'pending',
      items: 1,
      payment_method: booking.payment === 'cash' ? 'Cash' : 'InstaPay',
      type: 'booking',
      isBooking: true,
      courseTitle: booking.courseTitle,
      courseSlug: booking.courseSlug,
      address: {
        street: 'N/A',
        city: 'N/A',
        country: 'Egypt',
        phone: booking.phone
      },
      products: [{
        name: booking.courseTitle,
        quantity: 1,
        price: booking.coursePrice,
        image: 'https://images.unsplash.com/photo-1516321318423-f06f85e504b3?w=600',
        returned: false
      }],
      customer: {
        name: booking.name,
        email: booking.email,
        phone: booking.phone
      }
    }));

    // دمج الطلبات العادية مع الحجوزات
    setAllOrders([...regularOrders, ...bookingOrders]);
  }, []);

  const statusStyles = {
    processing: {
      bg: 'bg-gradient-to-br from-amber-50/50 to-orange-50/50 dark:from-amber-950/20 dark:to-orange-950/20',
      border: 'border-l-4 border-amber-500',
      badge: 'bg-gradient-to-r from-amber-500 to-orange-500',
      icon: 'text-amber-500',
      progress: 'from-amber-500 to-orange-500',
      lightBg: 'bg-amber-100/50 dark:bg-amber-900/20'
    },
    shipped: {
      bg: 'bg-gradient-to-br from-blue-50/50 to-indigo-50/50 dark:from-blue-950/20 dark:to-indigo-950/20',
      border: 'border-l-4 border-blue-500',
      badge: 'bg-gradient-to-r from-blue-500 to-indigo-500',
      icon: 'text-blue-500',
      progress: 'from-blue-500 to-indigo-500',
      lightBg: 'bg-blue-100/50 dark:bg-blue-900/20'
    },
    delivered: {
      bg: 'bg-gradient-to-br from-emerald-50/50 to-green-50/50 dark:from-emerald-950/20 dark:to-green-950/20',
      border: 'border-l-4 border-emerald-500',
      badge: 'bg-gradient-to-r from-emerald-500 to-green-500',
      icon: 'text-emerald-500',
      progress: 'from-emerald-500 to-green-500',
      lightBg: 'bg-emerald-100/50 dark:bg-emerald-900/20'
    },
    cancelled: {
      bg: 'bg-gradient-to-br from-rose-50/50 to-red-50/50 dark:from-rose-950/20 dark:to-red-950/20',
      border: 'border-l-4 border-rose-500',
      badge: 'bg-gradient-to-r from-rose-500 to-red-500',
      icon: 'text-rose-500',
      progress: 'from-rose-500 to-red-500',
      lightBg: 'bg-rose-100/50 dark:bg-rose-900/20'
    },
    pending: {
      bg: 'bg-gradient-to-br from-purple-50/50 to-pink-50/50 dark:from-purple-950/20 dark:to-pink-950/20',
      border: 'border-l-4 border-purple-500',
      badge: 'bg-gradient-to-r from-purple-500 to-pink-500',
      icon: 'text-purple-500',
      progress: 'from-purple-500 to-pink-500',
      lightBg: 'bg-purple-100/50 dark:bg-purple-900/20'
    }
  };

  const filters = [
    { value: 'all', label: 'All Orders', icon: Icons.ShoppingBag, color: 'from-indigo-600 to-purple-600' },
    { value: 'processing', label: 'Processing', icon: Icons.Clock, color: 'from-amber-500 to-orange-500' },
    { value: 'shipped', label: 'Shipped', icon: Icons.Truck, color: 'from-blue-500 to-indigo-500' },
    { value: 'delivered', label: 'Delivered', icon: Icons.CheckCircle, color: 'from-emerald-500 to-green-500' },
    { value: 'cancelled', label: 'Cancelled', icon: Icons.XCircle, color: 'from-rose-500 to-red-500' },
    { value: 'pending', label: 'Pending', icon: Icons.Clock, color: 'from-purple-500 to-pink-500' }
  ];

  const getStatusIcon = (status) => {
    switch(status) {
      case 'delivered':
        return <Icons.CheckCircleSolid />;
      case 'shipped':
        return <Icons.Truck />;
      case 'processing':
        return <Icons.Clock />;
      case 'cancelled':
        return <Icons.XCircle />;
      case 'pending':
        return <Icons.Clock />;
      default:
        return <Icons.Cube />;
    }
  };

  const getStatusProgress = (status) => {
    switch(status) {
      case 'delivered':
        return '100%';
      case 'shipped':
        return '66%';
      case 'processing':
        return '33%';
      case 'pending':
        return '10%';
      case 'cancelled':
        return '0%';
      default:
        return '25%';
    }
  };

  const filteredOrders = activeFilter === 'all' 
    ? allOrders 
    : allOrders.filter(order => order.status === activeFilter);

  const handleBookAgain = (order) => {
    if (order.isBooking && order.courseSlug) {
      window.location.href = `/book/${order.courseSlug}`;
    }
  };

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
        
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
          <div className="text-center">
            <div className="inline-flex items-center bg-white/10 backdrop-blur-xl px-5 py-2.5 rounded-full border border-white/20 shadow-2xl mb-6 hover:border-white/30 transition-all duration-500 group">
              <span className="relative flex h-2.5 w-2.5">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-green-400 opacity-75" />
                <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-green-500" />
              </span>
              <span className="ml-2 text-sm font-medium text-white/90 group-hover:text-white transition-colors">
                ORDER TRACKING
              </span>
              <span className="ml-2">
                <Icons.ChevronRight />
              </span>
            </div>
            
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-black text-white mb-6">
              My{' '}
              <span className="bg-gradient-to-r from-yellow-300 via-pink-300 to-purple-300 bg-clip-text text-transparent">
                Orders
              </span>
            </h1>
            
            <p className="text-xl text-white max-w-2xl mx-auto leading-relaxed">
              Track, manage, and review your orders all in one place
            </p>

            <div className="flex justify-center gap-8 mt-12">
              <div className="text-center">
                <div className="text-3xl font-bold text-white">{allOrders.length}</div>
                <div className="text-sm text-indigo-200">Total Orders</div>
              </div>
              <div className="w-px h-10 bg-white/20" />
              <div className="text-center">
                <div className="text-3xl font-bold text-white">
                  {allOrders.filter(o => o.status === 'delivered').length}
                </div>
                <div className="text-sm text-indigo-200">Delivered</div>
              </div>
              <div className="w-px h-10 bg-white/20" />
              <div className="text-center">
                <div className="text-3xl font-bold text-white">
                  {allOrders.filter(o => o.status === 'processing' || o.status === 'shipped' || o.status === 'pending').length}
                </div>
                <div className="text-sm text-indigo-200">Active</div>
              </div>
            </div>
          </div>
        </div>

        <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2">
          <div className="flex flex-col items-center space-y-2">
            <span className="text-white/50 text-xs tracking-widest uppercase">Scroll</span>
            <div className="w-6 h-10 border-2 border-white/30 rounded-full flex justify-center">
              <div className="w-1.5 h-1.5 bg-white rounded-full mt-2 animate-scroll" />
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        {/* Filters */}
        <div className="mb-12">
          <div className="flex flex-wrap gap-3 justify-center">
            {filters.map((filter) => {
              const Icon = filter.icon;
              const count = filter.value === 'all' 
                ? allOrders.length 
                : allOrders.filter(o => o.status === filter.value).length;
              
              return (
                <button
                  key={filter.value}
                  onClick={() => setActiveFilter(filter.value)}
                  className={`
                    group relative inline-flex items-center px-6 py-3 rounded-2xl text-sm font-semibold transition-all duration-500
                    ${activeFilter === filter.value
                      ? `bg-gradient-to-r ${filter.color} text-white shadow-xl scale-105`
                      : 'bg-white/80 dark:bg-gray-900/80 backdrop-blur-sm text-gray-700 dark:text-gray-300 border border-gray-200 dark:border-gray-700 hover:border-indigo-300 dark:hover:border-indigo-700 hover:shadow-lg hover:scale-105'
                    }
                  `}
                >
                  <span className="mr-2 transition-transform duration-300 group-hover:scale-110">
                    <Icon />
                  </span>
                  {filter.label}
                  {count > 0 && (
                    <span className={`
                      ml-2 px-2 py-0.5 rounded-full text-xs font-bold
                      ${activeFilter === filter.value
                        ? 'bg-white/30 text-white'
                        : `bg-gradient-to-r ${filter.color} text-white`
                      }
                    `}>
                      {count}
                    </span>
                  )}
                </button>
              );
            })}
          </div>
        </div>

        {/* Orders Grid */}
        <div className="space-y-6">
          {filteredOrders.length > 0 ? (
            filteredOrders.map((order, index) => {
              const style = statusStyles[order.status] || statusStyles.processing;
              
              return (
                <div 
                  key={order.id} 
                  className={`
                    group relative bg-white/80 dark:bg-gray-900/80 backdrop-blur-xl rounded-3xl 
                    border border-gray-100 dark:border-gray-800 hover:border-indigo-200 dark:hover:border-indigo-800
                    transition-all duration-700 hover:shadow-2xl hover:-translate-y-1
                    animate-fade-in-up
                  `}
                  style={{ animationDelay: `${index * 100}ms` }}
                >
                  <div className={`absolute inset-0 bg-gradient-to-br ${style.bg} opacity-50 rounded-3xl transition-opacity duration-500`} />
                  
                  <div className="absolute top-0 right-0 w-48 h-48 bg-gradient-to-br from-white/5 to-transparent rounded-full transform translate-x-24 -translate-y-24" />
                  <div className="absolute bottom-0 left-0 w-48 h-48 bg-gradient-to-tr from-black/5 to-transparent rounded-full transform -translate-x-24 translate-y-24" />
                  
                  <div className="relative p-6 md:p-8">
                    <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6">
                      <div className="flex items-start space-x-5">
                        <div className={`
                          relative flex-shrink-0 p-4 rounded-2xl
                          ${style.lightBg} shadow-lg transform group-hover:scale-110 group-hover:rotate-3 transition-all duration-500
                        `}>
                          <div className={`absolute inset-0 bg-gradient-to-r ${style.progress} rounded-2xl blur-xl opacity-20 group-hover:opacity-30 transition-opacity duration-500`} />
                          <span className={`relative ${style.icon}`}>
                            {getStatusIcon(order.status)}
                          </span>
                        </div>
                        
                        <div>
                          <div className="flex items-center flex-wrap gap-3 mb-2">
                            <h2 className="text-xl font-bold text-gray-900 dark:text-white group-hover:text-indigo-600 dark:group-hover:text-indigo-400 transition-colors">
                              {order.id}
                              {order.isBooking && (
                                <span className="ml-2 px-2 py-1 bg-gradient-to-r from-purple-500 to-pink-500 text-white text-xs rounded-full">
                                  Course
                                </span>
                              )}
                            </h2>
                            <span className={`
                              inline-flex items-center px-4 py-1.5 rounded-xl text-xs font-bold uppercase tracking-wider text-white
                              ${style.badge} shadow-lg
                            `}>
                              {order.status}
                            </span>
                          </div>
                          
                          <div className="flex items-center gap-4 text-sm">
                            <div className="flex items-center text-gray-600 dark:text-gray-400">
                              <span className="mr-1.5 text-gray-400">
                                <Icons.Calendar />
                              </span>
                              {order.date}
                            </div>
                            <div className="flex items-center text-gray-600 dark:text-gray-400">
                              <span className="mr-1.5 text-gray-400">
                                <Icons.Cube />
                              </span>
                              {order.items} {order.items === 1 ? 'Item' : 'Items'}
                            </div>
                            {order.tracking && (
                              <div className="flex items-center text-gray-600 dark:text-gray-400">
                                <span className="mr-1.5 text-gray-400">
                                  <Icons.Truck />
                                </span>
                                {order.tracking}
                              </div>
                            )}
                          </div>
                        </div>
                      </div>

                      <div className="flex items-center gap-6 lg:ml-0 ml-16">
                        <div className="text-right">
                          <p className="text-sm font-medium text-gray-500 dark:text-gray-400 mb-1">Total Amount</p>
                          <p className="text-3xl font-bold bg-gradient-to-r from-indigo-600 to-purple-600 bg-clip-text text-transparent">
                            EGP {order.total.toLocaleString()}
                          </p>
                        </div>
                        <button
                          onClick={() => setSelectedOrder(selectedOrder === order.id ? null : order.id)}
                          className={`
                            inline-flex items-center px-6 py-3 rounded-xl font-semibold transition-all duration-500
                            ${selectedOrder === order.id
                              ? 'bg-gradient-to-r from-indigo-600 to-purple-600 text-white shadow-xl shadow-indigo-500/25 scale-105'
                              : 'bg-white dark:bg-gray-900 text-gray-700 dark:text-gray-300 shadow-md hover:shadow-xl border border-gray-200 dark:border-gray-700 hover:border-indigo-300 dark:hover:border-indigo-700 hover:scale-105'
                            }
                          `}
                        >
                          {selectedOrder === order.id ? 'Hide Details' : 'View Details'}
                          <span className={`
                            ml-2 transition-all duration-500
                            ${selectedOrder === order.id ? 'rotate-90' : 'group-hover:translate-x-1'}
                          `}>
                            <Icons.ChevronRight />
                          </span>
                        </button>
                      </div>
                    </div>

                    {order.status !== 'cancelled' && order.status !== 'delivered' && (
                      <div className="mt-6 ml-16">
                        <div className="flex items-center justify-between mb-3">
                          <span className="text-sm font-semibold text-gray-700 dark:text-gray-300 flex items-center">
                            <span className="mr-1.5 text-gray-500">
                              <Icons.Clock />
                            </span>
                            Order Progress
                          </span>
                          <span className={`
                            px-3 py-1 rounded-lg text-xs font-bold uppercase tracking-wider text-white
                            ${style.badge}
                          `}>
                            {order.status}
                          </span>
                        </div>
                        <div className="h-2.5 bg-gray-200/70 dark:bg-gray-700/70 rounded-full overflow-hidden p-0.5">
                          <div 
                            className={`
                              h-full rounded-full bg-gradient-to-r ${style.progress}
                              transition-all duration-1000 ease-out
                            `}
                            style={{ width: getStatusProgress(order.status) }}
                          />
                        </div>
                        <div className="flex justify-between mt-2 text-xs text-gray-500 dark:text-gray-400">
                          <span className="font-medium text-amber-600 dark:text-amber-400">Processing</span>
                          <span className="font-medium text-blue-600 dark:text-blue-400">Shipped</span>
                          <span className="font-medium text-emerald-600 dark:text-emerald-400">Delivered</span>
                        </div>
                      </div>
                    )}
                  </div>

                  {selectedOrder === order.id && (
                    <div className="relative bg-white/90 dark:bg-gray-900/90 backdrop-blur-xl p-6 md:p-8 border-t border-gray-100 dark:border-gray-800">
                      <div className="mb-8">
                        <h3 className="text-lg font-bold text-gray-900 dark:text-white mb-6 flex items-center">
                          <span className="p-2 bg-gradient-to-br from-indigo-500 to-purple-600 rounded-xl shadow-md mr-3 text-white transform group-hover:scale-110 transition-transform duration-500">
                            {order.isBooking ? <Icons.BookOpen /> : <Icons.Cube />}
                          </span>
                          {order.isBooking ? 'Course Details' : 'Order Items'}
                        </h3>
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                          {order.products.map((product, idx) => (
                            <div 
                              key={idx} 
                              className="flex items-center bg-white dark:bg-gray-900 p-4 rounded-2xl shadow-md hover:shadow-xl transition-all duration-500 border border-gray-100 dark:border-gray-800 group hover:scale-[1.02] hover:-translate-y-1"
                            >
                              <div className="h-20 w-20 flex-shrink-0 bg-gradient-to-br from-gray-100 to-gray-200 dark:from-gray-800 dark:to-gray-900 rounded-xl overflow-hidden">
                                <img 
                                  src={product.image} 
                                  alt={product.name} 
                                  className="h-full w-full object-cover group-hover:scale-110 transition-transform duration-700"
                                />
                              </div>
                              <div className="ml-4 flex-1">
                                <p className="text-sm font-bold text-gray-900 dark:text-white mb-1 group-hover:text-indigo-600 dark:group-hover:text-indigo-400 transition-colors">
                                  {product.name}
                                </p>
                                <p className="text-xs text-gray-500 dark:text-gray-400 mb-2">Qty: {product.quantity}</p>
                                <div className="flex items-center justify-between">
                                  <p className="text-base font-bold bg-gradient-to-r from-indigo-600 to-purple-600 bg-clip-text text-transparent">
                                    EGP {product.price.toLocaleString()}
                                  </p>
                                  {product.returned && (
                                    <span className="px-2 py-1 bg-gradient-to-r from-orange-500 to-red-500 text-white text-xs font-bold rounded-lg">
                                      Returned
                                    </span>
                                  )}
                                </div>
                              </div>
                            </div>
                          ))}
                        </div>
                      </div>

                      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-8">
                        {!order.isBooking && (
                          <div className="group bg-gradient-to-br from-gray-50 to-white dark:from-gray-900/50 dark:to-gray-900/30 p-5 rounded-2xl shadow-md hover:shadow-xl border border-gray-100 dark:border-gray-800 transition-all duration-500 hover:scale-[1.02] hover:-translate-y-1">
                            <h3 className="text-sm font-bold text-gray-900 dark:text-white mb-4 flex items-center">
                              <span className="p-1.5 bg-gradient-to-br from-blue-500 to-indigo-500 rounded-lg mr-2 text-white transform group-hover:scale-110 transition-transform duration-500">
                                <Icons.MapPin />
                              </span>
                              Shipping Address
                            </h3>
                            <p className="text-sm text-gray-600 dark:text-gray-400 leading-relaxed">
                              {order.address.street}<br />
                              {order.address.city}, {order.address.country}<br />
                              {order.address.phone}
                            </p>
                          </div>
                        )}

                        <div className="group bg-gradient-to-br from-gray-50 to-white dark:from-gray-900/50 dark:to-gray-900/30 p-5 rounded-2xl shadow-md hover:shadow-xl border border-gray-100 dark:border-gray-800 transition-all duration-500 hover:scale-[1.02] hover:-translate-y-1">
                          <h3 className="text-sm font-bold text-gray-900 dark:text-white mb-4 flex items-center">
                            <span className="p-1.5 bg-gradient-to-br from-purple-500 to-pink-500 rounded-lg mr-2 text-white transform group-hover:scale-110 transition-transform duration-500">
                              <Icons.DocumentText />
                            </span>
                            {order.isBooking ? 'Booking Details' : 'Order Details'}
                          </h3>
                          <div className="space-y-2 text-sm">
                            <div className="flex justify-between">
                              <span className="text-gray-500 dark:text-gray-400">ID:</span>
                              <span className="font-bold text-gray-900 dark:text-white">{order.id}</span>
                            </div>
                            <div className="flex justify-between">
                              <span className="text-gray-500 dark:text-gray-400">Payment:</span>
                              <span className="font-bold text-gray-900 dark:text-white">{order.payment_method}</span>
                            </div>
                            {order.customer && (
                              <>
                                <div className="flex justify-between">
                                  <span className="text-gray-500 dark:text-gray-400">Name:</span>
                                  <span className="font-bold text-gray-900 dark:text-white">{order.customer.name}</span>
                                </div>
                                <div className="flex justify-between">
                                  <span className="text-gray-500 dark:text-gray-400">Email:</span>
                                  <span className="font-bold text-gray-900 dark:text-white">{order.customer.email}</span>
                                </div>
                              </>
                            )}
                            {order.tracking && (
                              <div className="flex justify-between">
                                <span className="text-gray-500 dark:text-gray-400">Tracking:</span>
                                <span className="font-bold text-transparent bg-gradient-to-r from-blue-600 to-indigo-600 bg-clip-text">
                                  {order.tracking}
                                </span>
                              </div>
                            )}
                          </div>
                        </div>

                        <div className="group bg-gradient-to-br from-gray-50 to-white dark:from-gray-900/50 dark:to-gray-900/30 p-5 rounded-2xl shadow-md hover:shadow-xl border border-gray-100 dark:border-gray-800 transition-all duration-500 hover:scale-[1.02] hover:-translate-y-1">
                          <h3 className="text-sm font-bold text-gray-900 dark:text-white mb-4 flex items-center">
                            <span className="p-1.5 bg-gradient-to-br from-emerald-500 to-green-500 rounded-lg mr-2 text-white transform group-hover:scale-110 transition-transform duration-500">
                              <Icons.CreditCard />
                            </span>
                            Order Summary
                          </h3>
                          <div className="space-y-2">
                            <div className="flex justify-between text-sm">
                              <span className="text-gray-500 dark:text-gray-400">Subtotal</span>
                              <span className="font-bold text-gray-900 dark:text-white">EGP {order.total.toLocaleString()}</span>
                            </div>
                            <div className="flex justify-between text-sm">
                              <span className="text-gray-500 dark:text-gray-400">Shipping</span>
                              <span className="font-bold text-emerald-600 dark:text-emerald-400">Free</span>
                            </div>
                            <div className="border-t border-gray-200 dark:border-gray-700 pt-2 mt-2">
                              <div className="flex justify-between">
                                <span className="font-bold text-gray-900 dark:text-white">Total</span>
                                <span className="font-bold text-xl bg-gradient-to-r from-indigo-600 to-purple-600 bg-clip-text text-transparent">
                                  EGP {order.total.toLocaleString()}
                                </span>
                              </div>
                            </div>
                          </div>
                        </div>
                      </div>

                      <div className="flex flex-wrap gap-3">
                        {order.status === 'delivered' && (
                          <>
                            <button className="group relative inline-flex items-center px-6 py-3 bg-gradient-to-r from-indigo-600 to-purple-600 text-white text-sm font-bold rounded-xl hover:from-indigo-700 hover:to-purple-700 transition-all duration-500 shadow-lg shadow-indigo-500/25 hover:shadow-xl hover:scale-105 overflow-hidden">
                            
                              <span className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-700" />
                              <span className="mr-2">
                                <Icons.ArrowPath />
                              </span>
                              Buy Again
                            </button>
                            <button className="group relative inline-flex items-center px-6 py-3 bg-gradient-to-r from-amber-500 to-orange-500 text-white text-sm font-bold rounded-xl hover:from-amber-600 hover:to-orange-600 transition-all duration-500 shadow-lg shadow-amber-500/25 hover:shadow-xl hover:scale-105 overflow-hidden">
                              <span className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-700" />
                              <span className="mr-2">
                                <Icons.Star />
                              </span>
                              Write a Review
                            </button>
                          </>
                        )}
                        {order.status === 'shipped' && (
                          <button className="group relative inline-flex items-center px-6 py-3 bg-gradient-to-r from-blue-600 to-indigo-600 text-white text-sm font-bold rounded-xl hover:from-blue-700 hover:to-indigo-700 transition-all duration-500 shadow-lg shadow-blue-500/25 hover:shadow-xl hover:scale-105 overflow-hidden">
                            <span className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-700" />
                            <span className="mr-2">
                              <Icons.Truck />
                            </span>
                            Track Package
                          </button>
                        )}
                        {order.status === 'processing' && (
                          <button className="group relative inline-flex items-center px-6 py-3 bg-gradient-to-r from-rose-500 to-red-500 text-white text-sm font-bold rounded-xl hover:from-rose-600 hover:to-red-600 transition-all duration-500 shadow-lg shadow-rose-500/25 hover:shadow-xl hover:scale-105 overflow-hidden">
                            <span className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-700" />
                            <span className="mr-2">
                              <Icons.XCircle />
                            </span>
                            Cancel Order
                          </button>
                        )}
                        {order.status === 'pending' && (
                          <>
                            <button className="group relative inline-flex items-center px-6 py-3 bg-gradient-to-r from-purple-500 to-pink-500 text-white text-sm font-bold rounded-xl hover:from-purple-600 hover:to-pink-600 transition-all duration-500 shadow-lg shadow-purple-500/25 hover:shadow-xl hover:scale-105 overflow-hidden">
                              <span className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-700" />
                              <span className="mr-2">
                                <Icons.Clock />
                              </span>
                              Pending Confirmation
                            </button>
                            {/* زر Book للحجوزات المعلقة */}
                            {order.isBooking && order.courseSlug && (
                              <Link
                                to={`/book/${order.courseSlug}`}
                                className="group relative inline-flex items-center px-6 py-3 bg-gradient-to-r from-indigo-600 to-purple-600 text-white text-sm font-bold rounded-xl hover:from-indigo-700 hover:to-purple-700 transition-all duration-500 shadow-lg shadow-indigo-500/25 hover:shadow-xl hover:scale-105 overflow-hidden"
                              >
                                <span className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-700" />
                                <span className="mr-2">
                                  <Icons.BookOpen />
                                </span>
                                Book Again
                              </Link>
                            )}
                          </>
                        )}
                        <button className="group relative inline-flex items-center px-6 py-3 bg-white dark:bg-gray-900 text-gray-700 dark:text-gray-300 text-sm font-bold rounded-xl hover:bg-gray-50 dark:hover:bg-gray-800 transition-all duration-500 shadow-md border border-gray-200 dark:border-gray-700 hover:border-indigo-300 dark:hover:border-indigo-700 hover:shadow-xl hover:scale-105 overflow-hidden">
                          <span className="absolute inset-0 bg-gradient-to-r from-indigo-500/10 to-purple-500/10 -translate-x-full group-hover:translate-x-full transition-transform duration-700" />
                          <span className="mr-2">
                            <Icons.DocumentText />
                          </span>
                          Invoice
                        </button>
                      </div>

                      {order.status === 'cancelled' && order.cancellation_reason && (
                        <div className="mt-4 p-4 bg-gradient-to-r from-rose-50 to-red-50 dark:from-rose-950/30 dark:to-red-950/30 rounded-xl border border-rose-200 dark:border-rose-800">
                          <p className="text-sm text-rose-700 dark:text-rose-400 flex items-center">
                            <span className="mr-2">
                              <Icons.XCircle />
                            </span>
                            <span className="font-bold">Cancellation reason:</span> 
                            <span className="ml-2">{order.cancellation_reason}</span>
                          </p>
                        </div>
                      )}
                    </div>
                  )}
                </div>
              );
            })
          ) : (
            <div className="relative text-center py-20 px-6 bg-white/80 dark:bg-gray-900/80 backdrop-blur-xl rounded-3xl border-2 border-dashed border-gray-200 dark:border-gray-700">
              <div className="relative">
                <div className="absolute inset-0 flex items-center justify-center">
                  <div className="w-32 h-32 bg-gradient-to-br from-indigo-100 to-purple-100 dark:from-indigo-900/30 dark:to-purple-900/30 rounded-full blur-3xl" />
                </div>
                <div className="relative">
                  <div className="inline-flex p-4 bg-gradient-to-br from-indigo-500 to-purple-600 rounded-3xl shadow-2xl mb-6 transform hover:scale-110 transition-transform duration-500">
                    <Icons.ShoppingBag />
                  </div>
                  <h3 className="text-2xl font-bold text-gray-900 dark:text-white mb-3">No orders found</h3>
                  <p className="text-gray-600 dark:text-gray-400 mb-8 max-w-md mx-auto">
                    {activeFilter === 'all' 
                      ? "You haven't placed any orders yet. Start shopping to see your orders here!" 
                      : `You don't have any ${activeFilter} orders at the moment`}
                  </p>
                  <Link
                    to="/shop"
                    className="group relative inline-flex items-center px-8 py-4 bg-gradient-to-r from-indigo-600 to-purple-600 text-white rounded-xl font-bold hover:from-indigo-700 hover:to-purple-700 transition-all duration-500 shadow-xl shadow-indigo-500/25 hover:shadow-2xl hover:scale-105 overflow-hidden"
                  >
                    <span className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-700" />
                    <span className="mr-2">
                      <Icons.Package />
                    </span>
                    Start Shopping
                  </Link>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>

      <Footer />
    </div>
  );
};

export default Orders;