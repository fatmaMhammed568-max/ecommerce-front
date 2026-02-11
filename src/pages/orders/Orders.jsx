import { useState } from "react";
import { Link } from "react-router-dom";
import { 
  FiEye, 
  FiFilter, 
  FiDownload, 
  FiSearch, 
  FiCalendar,
  FiTrendingUp,
  FiClock,
  FiCheckCircle,
  FiXCircle,
  FiMoreVertical
} from 'react-icons/fi';
import { 
  FaShoppingBag, 
  FaChartLine,
  FaUser,
  FaCreditCard
} from 'react-icons/fa';

export default function Orders() {
  const [selectedFilter, setSelectedFilter] = useState("all");
  
  const orders = [
    {
      id: 1,
      order_number: "#ORD-1001",
      customer: {
        name: "Fatma Mohammed",
        email: "fatma@mail.com",
        avatarColor: "bg-blue-100"
      },
      total: 3500,
      status: "Pending",
      date: "Feb 10, 2024, 10:30 AM",
      items: 2,
      payment: "Paid",
      paymentIcon: <FaCreditCard className="text-green-500" />,
      shipping: "Express",
      color: "bg-blue-50 border-blue-100"
    },
    {
      id: 2,
      order_number: "#ORD-1002",
      customer: {
        name: "Roka Mohammed",
        email: "Roka@mail.com",
        avatarColor: "bg-green-100"
      },
      total: 7200,
      status: "Completed",
      date: "Feb 9, 2024, 14:20 PM",
      items: 3,
      payment: "Paid",
      paymentIcon: <FaCreditCard className="text-green-500" />,
      shipping: "Standard",
      color: "bg-green-50 border-green-100"
    },
    {
      id: 3,
      order_number: "#ORD-1003",
      customer: {
        name: "Zozo Mohamed",
        email: "Zozo@mail.com",
        avatarColor: "bg-pink-100"
      },
      total: 4566,
      status: "Cancelled",
      date: "Feb 8, 2024, 09:15 AM",
      items: 1,
      payment: "Refunded",
      paymentIcon: <FaCreditCard className="text-red-500" />,
      shipping: "Express",
      color: "bg-red-50 border-red-100"
    },
    {
      id: 4,
      order_number: "#ORD-1004",
      customer: {
        name: "Hima Mohammed",
        email: "Hima@mail.com",
        avatarColor: "bg-purple-100"
      },
      total: 2800,
      status: "Pending",
      date: "Feb 7, 2024, 16:45 PM",
      items: 2,
      payment: "Pending",
      paymentIcon: <FaCreditCard className="text-amber-500" />,
      shipping: "Standard",
      color: "bg-amber-50 border-amber-100"
    },
    {
      id: 5,
      order_number: "#ORD-1005",
      customer: {
        name: "Lina Ahmed",
        email: "lina@mail.com",
        avatarColor: "bg-indigo-100"
      },
      total: 5600,
      status: "Completed",
      date: "Feb 6, 2024, 11:30 AM",
      items: 4,
      payment: "Paid",
      paymentIcon: <FaCreditCard className="text-green-500" />,
      shipping: "Express",
      color: "bg-emerald-50 border-emerald-100"
    },
    {
      id: 6,
      order_number: "#ORD-1006",
      customer: {
        name: "Nada Samy",
        email: "Nada@mail.com",
        avatarColor: "bg-orange-100"
      },
      total: 3900,
      status: "Processing",
      date: "Feb 5, 2024, 13:20 PM",
      items: 2,
      payment: "Paid",
      paymentIcon: <FaCreditCard className="text-green-500" />,
      shipping: "Standard",
      color: "bg-blue-50 border-blue-100"
    },
  ];

  const statusColors = {
    "Pending": "bg-amber-100 text-amber-800",
    "Completed": "bg-emerald-100 text-emerald-800",
    "Cancelled": "bg-red-100 text-red-800",
    "Processing": "bg-blue-100 text-blue-800",
  };

  const paymentColors = {
    "Paid": "bg-emerald-100 text-emerald-800",
    "Pending": "bg-amber-100 text-amber-800",
    "Refunded": "bg-red-100 text-red-800",
  };

  const filters = [
    { id: "all", label: "All Orders", count: 156 },
    { id: "pending", label: "Pending", count: 8 },
    { id: "completed", label: "Completed", count: 142 },
    { id: "cancelled", label: "Cancelled", count: 6 },
  ];

  const filteredOrders = selectedFilter === "all" 
    ? orders 
    : orders.filter(order => order.status.toLowerCase() === selectedFilter);

  return (
    <div>
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between mb-8">
        <div>
          <h1 className="text-2xl font-bold text-gray-800">Orders</h1>
          <p className="text-gray-500 mt-1">Track and manage all customer orders</p>
        </div>
        
        <div className="flex items-center gap-3 mt-4 md:mt-0">
          <button className="inline-flex items-center gap-2 bg-white border border-gray-300 text-gray-700 font-medium py-2.5 px-4 rounded-xl hover:bg-gray-50">
            <FiDownload size={18} />
            Export
          </button>
          <button className="inline-flex items-center gap-2 bg-primary text-white font-medium py-2.5 px-4 rounded-xl hover:bg-primary/90">
            <FaChartLine size={18} />
            Analytics
          </button>
        </div>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-8">
        <div className="bg-white p-5 rounded-xl border border-gray-100 shadow-sm">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-500">Total Orders</p>
              <h3 className="text-2xl font-bold text-gray-800 mt-1">156</h3>
              <p className="text-xs text-emerald-600 mt-1 flex items-center gap-1">
                <FiTrendingUp size={12} />
                This month
              </p>
            </div>
            <div className="p-3 bg-blue-50 rounded-lg">
              <FaShoppingBag size={24} className="text-blue-600" />
            </div>
          </div>
        </div>

        <div className="bg-white p-5 rounded-xl border border-gray-100 shadow-sm">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-500">Revenue</p>
              <h3 className="text-2xl font-bold text-gray-800 mt-1">EGP 45,800</h3>
              <p className="text-xs text-emerald-600 mt-1">+12% from last month</p>
            </div>
            <div className="p-3 bg-emerald-50 rounded-lg">
              <FiTrendingUp size={24} className="text-emerald-600" />
            </div>
          </div>
        </div>

        <div className="bg-white p-5 rounded-xl border border-gray-100 shadow-sm">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-500">Pending Orders</p>
              <h3 className="text-2xl font-bold text-gray-800 mt-1">8</h3>
              <p className="text-xs text-amber-600 mt-1">Require attention</p>
            </div>
            <div className="p-3 bg-amber-50 rounded-lg">
              <FiClock size={24} className="text-amber-600" />
            </div>
          </div>
        </div>

        <div className="bg-white p-5 rounded-xl border border-gray-100 shadow-sm">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-500">Avg. Order Value</p>
              <h3 className="text-2xl font-bold text-gray-800 mt-1">EGP 2,934</h3>
              <p className="text-xs text-gray-500 mt-1">Across all orders</p>
            </div>
            <div className="p-3 bg-purple-50 rounded-lg">
              <FaChartLine size={24} className="text-purple-600" />
            </div>
          </div>
        </div>
      </div>

      {/* Quick Filters */}
      <div className="flex flex-wrap gap-3 mb-6">
        {filters.map(filter => (
          <button
            key={filter.id}
            onClick={() => setSelectedFilter(filter.id)}
            className={`px-4 py-2.5 rounded-xl flex items-center gap-2 transition-all ${
              selectedFilter === filter.id
                ? "bg-primary text-white"
                : "bg-gray-100 text-gray-700 hover:bg-gray-200"
            }`}
          >
            {filter.label}
            <span className={`text-xs px-1.5 py-0.5 rounded-full ${
              selectedFilter === filter.id
                ? "bg-white/20"
                : "bg-gray-300 text-gray-700"
            }`}>
              {filter.count}
            </span>
          </button>
        ))}
      </div>

      {/* Search & Filters */}
      <div className="bg-white rounded-xl border border-gray-100 shadow-lg p-4 mb-6">
        <div className="flex flex-col md:flex-row md:items-center gap-4">
          {/* Search */}
          <div className="flex-1">
            <div className="relative">
              <FiSearch className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" size={20} />
              <input
                type="text"
                placeholder="Search orders by ID, customer, or email..."
                className="w-full pl-10 pr-4 py-2.5 bg-gray-50 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent"
              />
            </div>
          </div>

          {/* Filters */}
          <div className="flex flex-wrap gap-3">
            <select className="bg-white border border-gray-300 text-gray-700 py-2.5 px-4 rounded-xl focus:outline-none focus:ring-2 focus:ring-primary">
              <option>Last 30 days</option>
              <option>Last week</option>
              <option>Last month</option>
              <option>Custom range</option>
            </select>
            
            <select className="bg-white border border-gray-300 text-gray-700 py-2.5 px-4 rounded-xl focus:outline-none focus:ring-2 focus:ring-primary">
              <option>All Payment Methods</option>
              <option>Credit Card</option>
              <option>Cash on Delivery</option>
              <option>Bank Transfer</option>
            </select>
            
            <button className="inline-flex items-center gap-2 bg-gray-100 text-gray-700 font-medium py-2.5 px-4 rounded-xl hover:bg-gray-200">
              <FiFilter size={18} />
              More Filters
            </button>
          </div>
        </div>
      </div>

      {/* Orders Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredOrders.map(order => (
          <div 
            key={order.id} 
            className={`${order.color} border rounded-xl p-5 hover:shadow-lg transition-all duration-300`}
          >
            {/* Order Header */}
            <div className="flex items-start justify-between mb-4">
              <div className="flex items-center gap-3">
                <div className={`${order.customer.avatarColor} w-10 h-10 rounded-lg flex items-center justify-center`}>
                  <FaUser className="text-gray-600" size={18} />
                </div>
                <div>
                  <h3 className="font-bold text-gray-800">{order.order_number}</h3>
                  <p className="text-sm text-gray-500">{order.customer.name}</p>
                </div>
              </div>
              
              <div className="flex flex-col items-end gap-1">
                <span className={`inline-flex items-center px-3 py-1 rounded-full text-xs font-medium ${statusColors[order.status]}`}>
                  {order.status}
                </span>
                <span className={`inline-flex items-center px-2 py-1 rounded-full text-xs font-medium ${paymentColors[order.payment]}`}>
                  {order.payment}
                </span>
              </div>
            </div>

            {/* Order Details */}
            <div className="space-y-3 mb-4">
              <div className="flex items-center justify-between">
                <span className="text-sm text-gray-500">Date & Time</span>
                <div className="flex items-center gap-1 text-sm text-gray-600">
                  <FiClock size={12} />
                  {order.date}
                </div>
              </div>
              
              <div className="flex items-center justify-between">
                <span className="text-sm text-gray-500">Customer Email</span>
                <span className="text-sm font-medium text-gray-800">{order.customer.email}</span>
              </div>
              
              <div className="flex items-center justify-between">
                <span className="text-sm text-gray-500">Items</span>
                <span className="text-sm font-medium text-gray-800">{order.items} items</span>
              </div>
              
              <div className="flex items-center justify-between">
                <span className="text-sm text-gray-500">Shipping</span>
                <span className="text-sm font-medium text-gray-800">{order.shipping}</span>
              </div>
              
              <div className="flex items-center justify-between">
                <span className="text-sm text-gray-500">Payment Method</span>
                <div className="flex items-center gap-1">
                  {order.paymentIcon}
                  <span className="text-sm text-gray-600">{order.payment}</span>
                </div>
              </div>
              
              <div className="border-t border-gray-200 pt-3 mt-2">
                <div className="flex items-center justify-between">
                  <span className="text-sm font-medium text-gray-700">Total Amount</span>
                  <span className="text-lg font-bold text-primary">{order.total.toLocaleString()} EGP</span>
                </div>
              </div>
            </div>

            {/* Actions */}
            <div className="flex items-center justify-between pt-4 border-t border-gray-200">
              <div className="flex gap-2">
                <Link
                  to={`/orders/${order.id}`}
                  className="inline-flex items-center gap-1 text-sm text-primary hover:text-primary/80 font-medium"
                >
                  <FiEye size={14} />
                  View Details
                </Link>
                <button className="inline-flex items-center gap-1 text-sm text-blue-600 hover:text-blue-800 font-medium ml-3">
                  <FiCheckCircle size={14} />
                  Process
                </button>
              </div>
              
              <button className="text-gray-400 hover:text-gray-600">
                <FiMoreVertical size={18} />
              </button>
            </div>
          </div>
        ))}
      </div>

      {/* List View Toggle (مش ضروري بس لو عاوزة) */}
      <div className="mt-6 flex justify-center">
        <button className="inline-flex items-center gap-2 text-gray-600 hover:text-primary font-medium">
          <FaShoppingBag size={16} />
          Switch to List View
        </button>
      </div>

      {/* Pagination */}
      <div className="mt-8 flex items-center justify-between">
        <div className="text-sm text-gray-500">
          Showing {filteredOrders.length} of {selectedFilter === "all" ? 156 : filters.find(f => f.id === selectedFilter)?.count || 0} orders
        </div>
        <div className="flex items-center gap-2">
          <button className="w-8 h-8 flex items-center justify-center border border-gray-300 rounded-lg hover:bg-gray-50">
            ←
          </button>
          <button className="w-8 h-8 flex items-center justify-center bg-primary text-white rounded-lg">1</button>
          <button className="w-8 h-8 flex items-center justify-center border border-gray-300 rounded-lg hover:bg-gray-50">2</button>
          <button className="w-8 h-8 flex items-center justify-center border border-gray-300 rounded-lg hover:bg-gray-50">3</button>
          <span className="px-2">...</span>
          <button className="w-8 h-8 flex items-center justify-center border border-gray-300 rounded-lg hover:bg-gray-50">8</button>
          <button className="w-8 h-8 flex items-center justify-center border border-gray-300 rounded-lg hover:bg-gray-50">
            →
          </button>
        </div>
      </div>

      {/* Empty State */}
      {filteredOrders.length === 0 && (
        <div className="text-center py-12">
          <div className="w-20 h-20 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-4">
            <FaShoppingBag size={32} className="text-gray-400" />
          </div>
          <h3 className="text-lg font-medium text-gray-800 mb-2">No orders found</h3>
          <p className="text-gray-500 mb-6">No orders match your current filters</p>
          <button 
            onClick={() => setSelectedFilter("all")}
            className="inline-flex items-center gap-2 bg-primary text-white font-semibold py-2.5 px-5 rounded-xl hover:bg-primary/90"
          >
            View All Orders
          </button>
        </div>
      )}
    </div>
  );
}