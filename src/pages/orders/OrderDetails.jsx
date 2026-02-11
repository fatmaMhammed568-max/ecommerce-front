import { useState, useEffect } from "react";
import { useParams, Link } from "react-router-dom";
import { 
  FiUser, FiMail, FiPackage, FiShoppingBag, FiFileText, 
  FiClock, FiMapPin, FiCreditCard, FiArrowLeft, FiPrinter,
  FiCheckCircle, FiXCircle, FiMessageSquare, FiTruck, FiTag
} from 'react-icons/fi';
import { FaWhatsapp, FaPhoneAlt } from 'react-icons/fa';

export default function OrderDetails() {
  const { id } = useParams();
  const [order, setOrder] = useState(null);
  const [loading, setLoading] = useState(true);

  // بيانات تجريبية للـOrders
  const ordersData = [
    {
      id: "1",
      order_number: "#ORD-1001",
      date: "Feb 10, 2024, 10:30 AM",
      status: "Pending",
      customer: {
        name: "Fatma Mohammed",
        email: "fatma@mail.com",
        phone: "+20 123 456 7890",
        address: "123 Main Street, Cairo, Egypt"
      },
      products: [
        { name: "iPhone 14 Pro", price: 1500, quantity: 2, total: 3000 },
        { name: "AirPods Pro", price: 500, quantity: 1, total: 500 }
      ],
      payment: {
        method: "Credit Card",
        status: "Paid",
        transaction: "TX-789456123"
      },
      shipping: {
        method: "Express Delivery",
        cost: 100,
        estimated: "Feb 12, 2024",
        tracking: "TRK-789456123"
      }
    },
    {
      id: "2",
      order_number: "#ORD-1002",
      date: "Feb 9, 2024, 14:20 PM",
      status: "Completed",
      customer: {
        name: "Roka Mohaamed",
        email: "Roka@mail.com",
        phone: "+20 111 222 3333",
        address: "456 Garden City, Cairo, Egypt"
      },
      products: [
        { name: "MacBook Pro M3", price: 65000, quantity: 1, total: 65000 },
        { name: "USB-C Cable", price: 300, quantity: 2, total: 600 }
      ],
      payment: {
        method: "Cash on Delivery",
        status: "Paid",
        transaction: "TX-789456124"
      },
      shipping: {
        method: "Standard Delivery",
        cost: 50,
        estimated: "Feb 11, 2024",
        tracking: "TRK-789456124"
      }
    },
    {
      id: "4",
      order_number: "#ORD-1004",
      date: "Feb 7, 2024, 16:45 PM",
      status: "Pending",
      customer: {
        name: "Zozo Mohammed",
        email: "Zozo@mail.com",
        phone: "+20 555 666 7777",
        address: "789 Heliopolis, Cairo, Egypt"
      },
      products: [
        { name: "Wireless Headphones", price: 1200, quantity: 1, total: 1200 },
        { name: "Phone Case", price: 250, quantity: 2, total: 500 }
      ],
      payment: {
        method: "Credit Card",
        status: "Pending",
        transaction: "TX-789456126"
      },
      shipping: {
        method: "Standard Delivery",
        cost: 50,
        estimated: "Feb 9, 2024",
        tracking: "TRK-789456126"
      }
    },
    {
      id: "3",
      order_number: "#ORD-1003",
      date: "Feb 8, 2024, 09:15 AM",
      status: "Cancelled",
      customer: {
        name: "Hima Mohammed",
        email: "Hima@mail.com",
        phone: "+20 999 888 7777",
        address: "321 Zamalek, Cairo, Egypt"
      },
      products: [
        { name: "Designer Handbag", price: 4500, quantity: 1, total: 4500 }
      ],
      payment: {
        method: "Credit Card",
        status: "Refunded",
        transaction: "TX-789456125"
      },
      shipping: {
        method: "Express Delivery",
        cost: 100,
        estimated: "Feb 10, 2024",
        tracking: "TRK-789456125"
      }
    },
    {
      id: "5",
      order_number: "#ORD-1005",
      date: "Feb 6, 2024, 11:30 AM",
      status: "Completed",
      customer: {
        name: "Lina Ahmed",
        email: "lina@mail.com",
        phone: "+20 333 444 5555",
        address: "654 Maadi, Cairo, Egypt"
      },
      products: [
        { name: "Smart Watch", price: 3500, quantity: 2, total: 7000 },
        { name: "Charger", price: 400, quantity: 1, total: 400 }
      ],
      payment: {
        method: "Bank Transfer",
        status: "Paid",
        transaction: "TX-789456127"
      },
      shipping: {
        method: "Express Delivery",
        cost: 100,
        estimated: "Feb 8, 2024",
        tracking: "TRK-789456127"
      }
    },
    {
      id: "6",
      order_number: "#ORD-1006",
      date: "Feb 5, 2024, 13:20 PM",
      status: "Processing",
      customer: {
        name: "Nada Samy",
        email: "Nada@mail.com",
        phone: "+20 777 888 9999",
        address: "987 Nasr City, Cairo, Egypt"
      },
      products: [
        { name: "Gaming Laptop", price: 28000, quantity: 1, total: 28000 },
        { name: "Mouse", price: 600, quantity: 1, total: 600 }
      ],
      payment: {
        method: "Credit Card",
        status: "Paid",
        transaction: "TX-789456128"
      },
      shipping: {
        method: "Standard Delivery",
        cost: 50,
        estimated: "Feb 7, 2024",
        tracking: "TRK-789456128"
      }
    },
  ];

  useEffect(() => {
    // محاكاة API call
    setLoading(true);
    
    // البحث عن الـOrder اللي الـid بتاعه مطابق
    const foundOrder = ordersData.find(order => order.id === id);
    
    if (foundOrder) {
      setOrder(foundOrder);
    } else {
      // لو مش لاقي الـOrder، هيعرض بيانات افتراضية
      setOrder({
        id: id,
        order_number: `#ORD-${id.padStart(4, '0')}`,
        date: new Date().toLocaleString('en-US', {
          month: 'short',
          day: 'numeric',
          year: 'numeric',
          hour: '2-digit',
          minute: '2-digit'
        }),
        status: "Pending",
        customer: {
          name: "Customer",
          email: "customer@example.com",
          phone: "+20 XXX XXX XXXX",
          address: "Address not specified"
        },
        products: [
          { name: "Product", price: 0, quantity: 1, total: 0 }
        ],
        payment: {
          method: "Not Specified",
          status: "Pending",
          transaction: "N/A"
        },
        shipping: {
          method: "Standard",
          cost: 0,
          estimated: "Not estimated",
          tracking: "N/A"
        }
      });
    }
    
    setTimeout(() => {
      setLoading(false);
    }, 300);
  }, [id]);

  // حساب الـTotal
  const calculateTotal = () => {
    if (!order) return 0;
    const subtotal = order.products.reduce((sum, item) => sum + item.total, 0);
    return subtotal + (order.shipping?.cost || 0);
  };

  // Status colors
  const getStatusColor = (status) => {
    switch (status) {
      case 'Pending': return 'bg-amber-100 text-amber-800 border border-amber-200';
      case 'Completed': return 'bg-emerald-100 text-emerald-800 border border-emerald-200';
      case 'Cancelled': return 'bg-red-100 text-red-800 border border-red-200';
      case 'Processing': return 'bg-blue-100 text-blue-800 border border-blue-200';
      default: return 'bg-gray-100 text-gray-800 border border-gray-200';
    }
  };

  if (loading) {
    return (
      <div className="max-w-4xl mx-auto p-6">
        <div className="flex items-center justify-center h-64">
          <div className="text-center">
            <div className="w-12 h-12 border-4 border-primary border-t-transparent rounded-full animate-spin mx-auto mb-4"></div>
            <p className="text-gray-600">Loading order details...</p>
          </div>
        </div>
      </div>
    );
  }

  if (!order) {
    return (
      <div className="max-w-4xl mx-auto p-6">
        <div className="text-center py-12">
          <div className="w-20 h-20 bg-red-100 rounded-full flex items-center justify-center mx-auto mb-4">
            <FiXCircle size={32} className="text-red-500" />
          </div>
          <h2 className="text-2xl font-bold text-gray-800 mb-2">Order Not Found</h2>
          <p className="text-gray-600 mb-6">The order you're looking for doesn't exist.</p>
          <Link 
            to="/orders" 
            className="inline-flex items-center gap-2 bg-primary text-white font-semibold py-2.5 px-5 rounded-xl hover:bg-primary/90"
          >
            <FiArrowLeft size={18} />
            Back to Orders
          </Link>
        </div>
      </div>
    );
  }

  const total = calculateTotal();

  return (
    <div className="max-w-6xl mx-auto">
      {/* Header */}
      <div className="mb-8">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div>
            <div className="flex items-center gap-2 mb-2">
              <Link 
                to="/orders" 
                className="inline-flex items-center gap-2 text-gray-600 hover:text-primary font-medium"
              >
                <FiArrowLeft size={18} />
                Back to Orders
              </Link>
            </div>
            
            <div className="flex flex-col md:flex-row md:items-center gap-4">
              <div>
                <h1 className="text-2xl font-bold text-gray-800">Order Details</h1>
                <div className="flex flex-wrap items-center gap-3 mt-2">
                  <div className="flex items-center gap-2">
                    <FiFileText size={16} className="text-gray-400" />
                    <span className="text-gray-600">Order ID: {order.order_number}</span>
                  </div>
                  <span className="text-gray-300 hidden md:block">•</span>
                  <div className="flex items-center gap-2">
                    <FiClock size={16} className="text-gray-400" />
                    <span className="text-gray-600">{order.date}</span>
                  </div>
                  <span className="text-gray-300 hidden md:block">•</span>
                  <span className={`inline-flex items-center px-3 py-1 rounded-full text-sm font-medium ${getStatusColor(order.status)}`}>
                    {order.status}
                  </span>
                </div>
              </div>
            </div>
          </div>
          
          <div className="flex items-center gap-3">
            <button className="inline-flex items-center gap-2 bg-white border border-gray-300 text-gray-700 font-medium py-2.5 px-4 rounded-xl hover:bg-gray-50">
              <FaWhatsapp size={18} className="text-green-500" />
              WhatsApp
            </button>
            <button className="inline-flex items-center gap-2 bg-white border border-gray-300 text-gray-700 font-medium py-2.5 px-4 rounded-xl hover:bg-gray-50">
              <FaPhoneAlt size={18} className="text-blue-500" />
              Call
            </button>
            <button className="inline-flex items-center gap-2 bg-primary text-white font-medium py-2.5 px-4 rounded-xl hover:bg-primary/90">
              <FiPrinter size={18} />
              Print Invoice
            </button>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Left Column - Order Info */}
        <div className="lg:col-span-2 space-y-6">
          {/* Customer Info */}
          <div className="bg-white rounded-xl border border-gray-100 shadow-lg p-6">
            <div className="flex items-center justify-between mb-6">
              <h3 className="text-lg font-bold text-gray-800 flex items-center gap-2">
                <FiUser size={20} className="text-primary" />
                Customer Information
              </h3>
              <button className="inline-flex items-center gap-2 text-blue-600 hover:text-blue-800 font-medium">
                <FiMessageSquare size={16} />
                Send Message
              </button>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <div className="mb-4">
                  <p className="text-sm text-gray-500 mb-1">Full Name</p>
                  <p className="font-medium text-gray-800 text-lg">{order.customer.name}</p>
                </div>
                
                <div className="mb-4">
                  <p className="text-sm text-gray-500 mb-1">Email Address</p>
                  <p className="font-medium text-gray-800 flex items-center gap-2">
                    <FiMail size={16} className="text-gray-400" />
                    {order.customer.email}
                  </p>
                </div>
              </div>
              
              <div>
                <div className="mb-4">
                  <p className="text-sm text-gray-500 mb-1">Phone Number</p>
                  <p className="font-medium text-gray-800 flex items-center gap-2">
                    <FaPhoneAlt size={16} className="text-gray-400" />
                    {order.customer.phone}
                  </p>
                </div>
                
                <div>
                  <p className="text-sm text-gray-500 mb-1">Shipping Address</p>
                  <p className="font-medium text-gray-800 flex items-start gap-2">
                    <FiMapPin size={16} className="text-gray-400 mt-1 flex-shrink-0" />
                    {order.customer.address}
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Order Items */}
          <div className="bg-white rounded-xl border border-gray-100 shadow-lg p-6">
            <div className="flex items-center justify-between mb-6">
              <h3 className="text-lg font-bold text-gray-800 flex items-center gap-2">
                <FiPackage size={20} className="text-primary" />
                Order Items ({order.products.length})
              </h3>
              <span className="text-gray-500">Order ID: {order.id}</span>
            </div>
            
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead>
                  <tr className="border-b border-gray-200">
                    <th className="text-left py-3 px-4 text-sm font-semibold text-gray-700">Product</th>
                    <th className="text-left py-3 px-4 text-sm font-semibold text-gray-700">Price</th>
                    <th className="text-left py-3 px-4 text-sm font-semibold text-gray-700">Quantity</th>
                    <th className="text-left py-3 px-4 text-sm font-semibold text-gray-700">Total</th>
                  </tr>
                </thead>
                <tbody>
                  {order.products.map((item, index) => (
                    <tr key={index} className="border-b border-gray-100 hover:bg-gray-50">
                      <td className="py-4 px-4">
                        <div className="flex items-center gap-3">
                          <div className="w-12 h-12 bg-gray-100 rounded-lg flex items-center justify-center">
                            <FiPackage size={18} className="text-gray-400" />
                          </div>
                          <div>
                            <p className="font-medium text-gray-800">{item.name}</p>
                            <p className="text-sm text-gray-500">Product SKU</p>
                          </div>
                        </div>
                      </td>
                      <td className="py-4 px-4 text-gray-600">{item.price.toLocaleString()} EGP</td>
                      <td className="py-4 px-4 text-gray-600">
                        <span className="inline-block px-3 py-1 bg-gray-100 rounded-md">
                          {item.quantity}
                        </span>
                      </td>
                      <td className="py-4 px-4 font-semibold text-gray-800">{item.total.toLocaleString()} EGP</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>

        {/* Right Column - Summary */}
        <div className="space-y-6">
          {/* Order Summary */}
          <div className="bg-white rounded-xl border border-gray-100 shadow-lg p-6">
            <h3 className="text-lg font-bold text-gray-800 mb-4 flex items-center gap-2">
              <FiShoppingBag size={20} className="text-primary" />
              Order Summary
            </h3>
            
            <div className="space-y-4">
              <div className="flex justify-between">
                <span className="text-gray-600">Subtotal</span>
                <span className="font-medium">{(total - (order.shipping?.cost || 0)).toLocaleString()} EGP</span>
              </div>
              
              <div className="flex justify-between">
                <span className="text-gray-600">Shipping</span>
                <span className="font-medium">{(order.shipping?.cost || 0).toLocaleString()} EGP</span>
              </div>
              
              <div className="flex justify-between">
                <span className="text-gray-600">Tax (0%)</span>
                <span className="font-medium">0 EGP</span>
              </div>
              
              <div className="border-t border-gray-200 pt-4 mt-2">
                <div className="flex justify-between text-lg font-bold">
                  <span>Total</span>
                  <span className="text-primary text-xl">{total.toLocaleString()} EGP</span>
                </div>
              </div>
            </div>
          </div>

          {/* Payment Info */}
          <div className="bg-white rounded-xl border border-gray-100 shadow-lg p-6">
            <h3 className="text-lg font-bold text-gray-800 mb-4 flex items-center gap-2">
              <FiCreditCard size={20} className="text-primary" />
              Payment Information
            </h3>
            
            <div className="space-y-4">
              <div>
                <p className="text-sm text-gray-500 mb-1">Payment Method</p>
                <p className="font-medium text-gray-800">{order.payment.method}</p>
              </div>
              
              <div>
                <p className="text-sm text-gray-500 mb-1">Payment Status</p>
                <span className={`inline-flex items-center px-3 py-1 rounded-full text-sm font-medium ${
                  order.payment.status === 'Paid' ? 'bg-emerald-100 text-emerald-800 border border-emerald-200' :
                  order.payment.status === 'Pending' ? 'bg-amber-100 text-amber-800 border border-amber-200' :
                  'bg-red-100 text-red-800 border border-red-200'
                }`}>
                  {order.payment.status}
                </span>
              </div>
              
              <div>
                <p className="text-sm text-gray-500 mb-1 flex items-center gap-1">
                  <FiTag size={14} />
                  Transaction ID
                </p>
                <p className="font-medium text-gray-800 text-sm">{order.payment.transaction}</p>
              </div>
            </div>
          </div>

          {/* Shipping Info */}
          <div className="bg-white rounded-xl border border-gray-100 shadow-lg p-6">
            <h3 className="text-lg font-bold text-gray-800 mb-4 flex items-center gap-2">
              <FiTruck size={20} className="text-primary" />
              Shipping Information
            </h3>
            
            <div className="space-y-4">
              <div>
                <p className="text-sm text-gray-500 mb-1">Shipping Method</p>
                <p className="font-medium text-gray-800">{order.shipping.method}</p>
              </div>
              
              <div>
                <p className="text-sm text-gray-500 mb-1">Shipping Cost</p>
                <p className="font-medium text-gray-800">{order.shipping.cost.toLocaleString()} EGP</p>
              </div>
              
              <div>
                <p className="text-sm text-gray-500 mb-1">Estimated Delivery</p>
                <p className="font-medium text-gray-800 flex items-center gap-2">
                  <FiClock size={14} className="text-gray-400" />
                  {order.shipping.estimated}
                </p>
              </div>
              
              <div>
                <p className="text-sm text-gray-500 mb-1">Tracking Number</p>
                <p className="font-medium text-gray-800 text-sm">{order.shipping.tracking}</p>
              </div>
            </div>
          </div>

          {/* Actions */}
          <div className="bg-gradient-to-br from-gray-50 to-gray-100 rounded-xl border border-gray-200 p-6">
            <h3 className="text-lg font-bold text-gray-800 mb-4">Order Actions</h3>
            
            <div className="space-y-3">
              {order.status === 'Pending' && (
                <button className="w-full bg-gradient-to-r from-emerald-500 to-teal-600 text-white font-semibold py-3 rounded-xl hover:shadow-lg transition-all duration-300 flex items-center justify-center gap-2">
                  <FiCheckCircle size={18} />
                  Mark as Completed
                </button>
              )}
              
              {order.status !== 'Cancelled' && (
                <button className="w-full border border-red-300 text-red-600 font-semibold py-3 rounded-xl hover:bg-red-50 transition-colors flex items-center justify-center gap-2">
                  <FiXCircle size={18} />
                  Cancel Order
                </button>
              )}
              
              <button className="w-full border border-gray-300 text-gray-700 font-semibold py-3 rounded-xl hover:bg-white transition-colors flex items-center justify-center gap-2">
                <FiMessageSquare size={18} />
                Contact Customer
              </button>
              
              <button className="w-full border border-blue-300 text-blue-600 font-semibold py-3 rounded-xl hover:bg-blue-50 transition-colors">
                Update Shipping
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}