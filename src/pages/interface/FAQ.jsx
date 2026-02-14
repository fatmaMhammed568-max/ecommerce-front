import { useState } from 'react';
import Navbar from '../../components/interface/Navbar';
import Footer from '../../components/interface/Footer';
import { Link } from 'react-router-dom';

// ========== أيقونات SVG حقيقية ==========
const Icons = {
  ChevronDown: () => (
    <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M19 9l-7 7-7-7" />
    </svg>
  ),
  ChevronRight: () => (
    <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 5l7 7-7 7" />
    </svg>
  ),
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
  Search: () => (
    <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M21 21l-5.197-5.197m0 0A7.5 7.5 0 105.196 5.196a7.5 7.5 0 0010.607 10.607z" />
    </svg>
  ),
  ShoppingBag: () => (
    <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z" />
    </svg>
  ),
  Truck: () => (
    <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 17a2 2 0 11-4 0 2 2 0 014 0zM19 17a2 2 0 11-4 0 2 2 0 014 0z" />
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M13 16V6a1 1 0 00-1-1H4a1 1 0 00-1 1v10a1 1 0 001 1h1m8-1a1 1 0 01-1 1H9m4-1V8a1 1 0 011-1h2.586a1 1 0 01.707.293l3.414 3.414a1 1 0 01.293.707V16a1 1 0 01-1 1h-1m-6-1a1 1 0 001 1h1M5 17a2 2 0 104 0m-4 0a2 2 0 114 0m6 0a2 2 0 104 0m-4 0a2 2 0 114 0" />
    </svg>
  ),
  CreditCard: () => (
    <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M2.25 8.25h19.5M2.25 9h19.5m-16.5 5.25h6m-6 2.25h3m-3.75 3h15a2.25 2.25 0 002.25-2.25V6.75A2.25 2.25 0 0019.5 4.5h-15a2.25 2.25 0 00-2.25 2.25v10.5A2.25 2.25 0 004.5 19.5z" />
    </svg>
  ),
  ArrowPath: () => (
    <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M16.023 9.348h4.992v-.001M2.985 19.644v-4.992m0 0h4.992m-4.993 0l3.181 3.183a8.25 8.25 0 0013.803-3.7M4.031 9.865a8.25 8.25 0 0113.803-3.7l3.181 3.182m0-4.991v4.99" />
    </svg>
  ),
  Shield: () => (
    <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 12.75L11.25 15 15 9.75m-3-7.036A11.959 11.959 0 013.598 6 11.99 11.99 0 003 9.749c0 5.592 3.824 10.29 9 11.623 5.176-1.332 9-6.03 9-11.622 0-1.31-.21-2.571-.598-3.751h-.152c-3.196 0-6.1-1.248-8.25-3.285z" />
    </svg>
  ),
  User: () => (
    <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M15.75 6a3.75 3.75 0 11-7.5 0 3.75 3.75 0 017.5 0zM4.501 20.118a7.5 7.5 0 0114.998 0A17.933 17.933 0 0112 21.75c-2.676 0-5.216-.584-7.499-1.632z" />
    </svg>
  )
};

const FAQ = () => {
  const [openIndex, setOpenIndex] = useState(null);
  const [searchQuery, setSearchQuery] = useState('');
  const [activeCategory, setActiveCategory] = useState('all');

  const categories = [
    { id: 'all', name: 'All Questions', icon: Icons.Sparkles, color: 'from-indigo-500 to-purple-500' },
    { id: 'orders', name: 'Orders & Shipping', icon: Icons.Truck, color: 'from-blue-500 to-cyan-500' },
    { id: 'returns', name: 'Returns & Refunds', icon: Icons.ArrowPath, color: 'from-green-500 to-emerald-500' },
    { id: 'payment', name: 'Payment', icon: Icons.CreditCard, color: 'from-purple-500 to-pink-500' },
    { id: 'account', name: 'Account', icon: Icons.User, color: 'from-yellow-500 to-orange-500' }
  ];

  const faqs = [
    {
      category: 'orders',
      categoryName: 'Orders & Shipping',
      questions: [
        {
          q: 'How long does shipping take?',
          a: 'Standard shipping takes 2-5 business days within Egypt. Express shipping is available for 1-2 business days at an additional cost.'
        },
        {
          q: 'Do you ship internationally?',
          a: 'Yes, we ship to select countries in the Middle East and Europe. Shipping costs and delivery times vary by location.'
        },
        {
          q: 'How can I track my order?',
          a: 'Once your order ships, you will receive a tracking number via email. You can also track your order in the "My Orders" section of your account.'
        },
        {
          q: 'Can I change my shipping address after placing an order?',
          a: 'If your order hasn\'t shipped yet, you can contact our support team to update the address. Once shipped, we cannot make changes.'
        }
      ]
    },
    {
      category: 'returns',
      categoryName: 'Returns & Refunds',
      questions: [
        {
          q: 'What is your return policy?',
          a: 'We offer a 30-day return policy for unused items in original packaging. Some exclusions apply for electronics and personal care items.'
        },
        {
          q: 'How do I initiate a return?',
          a: 'Go to "My Orders", select the order, and click "Return Items". Follow the instructions to print your return label and drop off the package.'
        },
        {
          q: 'When will I get my refund?',
          a: 'Refunds are processed within 5-7 business days after we receive and inspect your return. The credit will appear in your original payment method.'
        },
        {
          q: 'Who pays for return shipping?',
          a: 'We provide free return shipping for defective items or if we made an error. For other returns, the cost of return shipping is deducted from your refund.'
        }
      ]
    },
    {
      category: 'payment',
      categoryName: 'Payment',
      questions: [
        {
          q: 'What payment methods do you accept?',
          a: 'We accept Credit/Debit Cards (Visa, Mastercard), Bank Transfer, and Cash on Delivery (COD) for select locations.'
        },
        {
          q: 'Is it safe to use my credit card?',
          a: 'Yes, we use industry-standard SSL encryption to protect your payment information. We are PCI DSS compliant.'
        },
        {
          q: 'Do you offer installment payments?',
          a: 'Yes, we offer 3, 6, and 12-month installment plans through our partner banks. Look for the installment option at checkout.'
        }
      ]
    },
    {
      category: 'account',
      categoryName: 'Account',
      questions: [
        {
          q: 'How do I create an account?',
          a: 'Click "Login" in the top right corner, then "Create Account". Fill in your details and verify your email address.'
        },
        {
          q: 'I forgot my password. What should I do?',
          a: 'Click "Forgot Password" on the login page. We will send a password reset link to your email address.'
        },
        {
          q: 'How do I delete my account?',
          a: 'Please contact our customer support to request account deletion. We will process your request within 3 business days.'
        }
      ]
    }
  ];

  const filteredFaqs = faqs.filter(faq => {
    const matchesCategory = activeCategory === 'all' || faq.category === activeCategory;
    const matchesSearch = searchQuery === '' || 
      faq.questions.some(q => 
        q.q.toLowerCase().includes(searchQuery.toLowerCase()) || 
        q.a.toLowerCase().includes(searchQuery.toLowerCase())
      );
    return matchesCategory && matchesSearch;
  });

  const toggleQuestion = (categoryIndex, questionIndex) => {
    const globalIndex = `${categoryIndex}-${questionIndex}`;
    setOpenIndex(openIndex === globalIndex ? null : globalIndex);
  };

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
                FAQ
              </span>
              <span className="ml-2">
                <Icons.ChevronRight />
              </span>
            </div>
            
            {/* Title */}
            <h1 className="text-5xl md:text-6xl lg:text-7xl font-black text-white mb-6">
              Frequently Asked{' '}
              <span className="bg-gradient-to-r from-yellow-300 via-pink-300 to-purple-300 bg-clip-text text-transparent">
                Questions
              </span>
            </h1>
            
            {/* Description */}
            <p className="text-xl md:text-2xl text-white max-w-3xl mx-auto leading-relaxed">
              Find answers to common questions about our products and services
            </p>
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

      {/* Search Bar - بتصميم الهوم */}
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 -mt-8 relative z-10">
        <div className="bg-white/80 dark:bg-gray-900/80 backdrop-blur-xl rounded-3xl p-2 border border-gray-100 dark:border-gray-800 shadow-2xl">
          <div className="flex items-center">
            <div className="flex-1 flex items-center px-4">
              <span className="text-gray-400">
                <Icons.Search />
              </span>
              <input
                type="text"
                placeholder="Search for answers..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full px-4 py-4 bg-transparent border-none focus:outline-none text-gray-900 dark:text-white placeholder-gray-400"
              />
            </div>
            {searchQuery && (
              <button
                onClick={() => setSearchQuery('')}
                className="px-4 py-2 text-sm text-gray-500 hover:text-gray-700 dark:text-gray-400 dark:hover:text-gray-300"
              >
                Clear
              </button>
            )}
          </div>
        </div>
      </div>

      {/* Categories - بتصميم الهوم */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="flex flex-wrap gap-3 justify-center">
          {categories.map((category) => {
            const Icon = category.icon;
            return (
              <button
                key={category.id}
                onClick={() => setActiveCategory(category.id)}
                className={`
                  group relative inline-flex items-center px-6 py-3 rounded-2xl text-sm font-semibold transition-all duration-500
                  ${activeCategory === category.id
                    ? `bg-gradient-to-r ${category.color} text-white shadow-xl scale-105`
                    : 'bg-white/80 dark:bg-gray-900/80 backdrop-blur-sm text-gray-700 dark:text-gray-300 border border-gray-200 dark:border-gray-700 hover:border-indigo-300 dark:hover:border-indigo-700 hover:shadow-lg hover:scale-105'
                  }
                `}
              >
                <span className="mr-2 transition-transform duration-300 group-hover:scale-110">
                  <Icon />
                </span>
                {category.name}
              </button>
            );
          })}
        </div>
      </div>

      {/* FAQ Accordion - بتصميم الهوم */}
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="space-y-6">
          {filteredFaqs.length > 0 ? (
            filteredFaqs.map((category, categoryIndex) => (
              <div
                key={categoryIndex}
                className="bg-white/80 dark:bg-gray-900/80 backdrop-blur-xl rounded-3xl border border-gray-100 dark:border-gray-800 overflow-hidden animate-fade-in-up"
                style={{ animationDelay: `${categoryIndex * 100}ms` }}
              >
                {/* Category Header */}
                <div className="bg-gradient-to-r from-indigo-50 to-purple-50 dark:from-indigo-950/30 dark:to-purple-950/30 px-8 py-5 border-b border-gray-100 dark:border-gray-800">
                  <h2 className="text-xl font-bold bg-gradient-to-r from-indigo-600 to-purple-600 bg-clip-text text-transparent">
                    {category.categoryName}
                  </h2>
                </div>
                
                {/* Questions */}
                <div className="divide-y divide-gray-100 dark:divide-gray-800">
                  {category.questions.map((faq, questionIndex) => {
                    const isOpen = openIndex === `${categoryIndex}-${questionIndex}`;
                    
                    return (
                      <div key={questionIndex} className="p-6">
                        <button
                          onClick={() => toggleQuestion(categoryIndex, questionIndex)}
                          className="flex justify-between items-center w-full text-left group"
                        >
                          <span className="text-lg font-semibold text-gray-900 dark:text-white group-hover:text-indigo-600 dark:group-hover:text-indigo-400 transition-colors pr-8">
                            {faq.q}
                          </span>
                          <span className={`
                            flex-shrink-0 w-8 h-8 rounded-full bg-gradient-to-r from-indigo-100 to-purple-100 dark:from-indigo-900/30 dark:to-purple-900/30 flex items-center justify-center transition-all duration-500
                            ${isOpen ? 'bg-gradient-to-r from-indigo-500 to-purple-500 text-white rotate-180' : ''}
                          `}>
                            <Icons.ChevronDown />
                          </span>
                        </button>
                        
                        <div 
                          className={`
                            mt-4 text-gray-600 dark:text-gray-400 leading-relaxed transition-all duration-500 overflow-hidden
                            ${isOpen ? 'max-h-96 opacity-100' : 'max-h-0 opacity-0'}
                          `}
                        >
                          {faq.a}
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>
            ))
          ) : (
            <div className="text-center py-20 px-6 bg-white/80 dark:bg-gray-900/80 backdrop-blur-xl rounded-3xl border-2 border-dashed border-gray-200 dark:border-gray-700">
              <div className="inline-flex p-4 bg-gradient-to-br from-indigo-100 to-purple-100 dark:from-indigo-900/30 dark:to-purple-900/30 rounded-3xl mb-4">
                <Icons.Search />
              </div>
              <h3 className="text-2xl font-bold text-gray-900 dark:text-white mb-2">No results found</h3>
              <p className="text-gray-600 dark:text-gray-400 mb-6 max-w-md mx-auto">
                We couldn't find any questions matching your search. Try different keywords or browse all categories.
              </p>
              <button
                onClick={() => {
                  setSearchQuery('');
                  setActiveCategory('all');
                }}
                className="inline-flex items-center px-6 py-3 bg-gradient-to-r from-indigo-600 to-purple-600 text-white font-semibold rounded-xl hover:from-indigo-700 hover:to-purple-700 transition-all duration-500 shadow-lg hover:shadow-xl"
              >
                Clear Filters
              </button>
            </div>
          )}
        </div>
      </div>

      {/* Still Have Questions - بتصميم الهوم */}
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <div className="relative bg-gradient-to-br from-indigo-900 via-purple-900 to-pink-800 rounded-3xl overflow-hidden">
          <div className="absolute inset-0">
            <div className="absolute top-0 left-0 w-full h-full bg-grid-white/[0.05] bg-[size:30px_30px]" />
            <div className="absolute top-0 left-0 w-full h-full bg-gradient-to-t from-black/50 to-transparent" />
          </div>
          
          <div className="relative px-8 py-16 md:py-20 text-center">
            <div className="inline-flex items-center bg-white/10 backdrop-blur-xl px-5 py-2.5 rounded-full border border-white/20 shadow-2xl mb-6">
              <Icons.Fire />
              <span className="ml-2 text-sm font-medium text-white/90">Still Have Questions?</span>
            </div>
            
            <h3 className="text-3xl md:text-4xl font-bold text-white mb-4">
              Can't find what you're looking for?
            </h3>
            
            <p className="text-xl text-indigo-100 mb-8 max-w-2xl mx-auto">
              Our support team is here to help you 24/7
            </p>
            
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link
                to="/contact"
                className="group relative inline-flex items-center px-8 py-4 bg-white text-indigo-900 font-bold rounded-2xl hover:bg-indigo-50 transition-all duration-500 shadow-2xl hover:shadow-indigo-500/25 transform hover:scale-105 overflow-hidden"
              >
                <span className="absolute inset-0 bg-gradient-to-r from-transparent via-indigo-500/10 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-700" />
                Contact Support
                <span className="ml-2 group-hover:translate-x-1 transition-transform duration-300">
                  <Icons.ChevronRight />
                </span>
              </Link>
              
              <Link
                to="/contact"
                className="group relative inline-flex items-center px-8 py-4 bg-transparent border-2 border-white/30 text-white font-bold rounded-2xl hover:bg-white/10 hover:border-white/50 transition-all duration-500 transform hover:scale-105 overflow-hidden"
              >
                Visit Help Center
                <span className="ml-2 group-hover:translate-x-1 transition-transform duration-300">
                  <Icons.ChevronRight />
                </span>
              </Link>
            </div>
          </div>
        </div>
      </div>

      <Footer />
    </div>
  );
};

export default FAQ;