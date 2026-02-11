import Card from "../../components/Card";
import { Link } from 'react-router-dom';
import { 
  FiPackage, 
  FiFolder, 
  FiShoppingCart, 
  FiUsers, 
  FiPlus, 
  FiDollarSign,
  FiTrendingUp,
  FiEye,
  FiBarChart2,
  FiActivity,
  FiUserPlus,
  FiShoppingBag,
  FiAlertTriangle,
  FiCalendar,
  FiBox,
  FiUser,
  FiChevronRight
} from 'react-icons/fi';
import { 
  FaBoxOpen,
  FaChartLine,
  FaShoppingBag as FaShoppingBagSolid,
  FaExclamationCircle
} from 'react-icons/fa';

export default function Dashboard() {
  const statsCards = [
    {
      title: "Total Revenue",
      value: "EGP 45,800",
      icon: <FiDollarSign size={24} className="text-white" />,
      color: "success",
      trend: "+12%",
      link: "/orders",
      description: "This month"
    },
    {
      title: "Total Products",
      value: "120",
      icon: <FaBoxOpen size={24} className="text-white" />,
      color: "primary",
      trend: "+8",
      link: "/products",
      description: "Active items"
    },
    {
      title: "Categories",
      value: "8",
      icon: <FiFolder size={24} className="text-white" />,
      color: "warning",
      trend: "+2",
      link: "/categories",
      description: "Organized"
    },
    {
      title: "Active Users",
      value: "20",
      icon: <FiUsers size={24} className="text-white" />,
      color: "danger",
      trend: "+5",
      link: "/users",
      description: "Monthly active"
    },
  ];

  const quickActions = [
    {
      title: "Manage Products",
      description: "View, add, or edit products",
      icon: <FiPackage size={24} className="text-blue-600" />,
      link: "/products",
      buttonText: "View Products",
      color: "bg-gradient-to-br from-blue-50 to-blue-100 border border-blue-200"
    },
    {
      title: "Categories",
      description: "Organize your product categories",
      icon: <FiFolder size={24} className="text-emerald-600" />,
      link: "/categories",
      buttonText: "Manage Categories",
      color: "bg-gradient-to-br from-emerald-50 to-emerald-100 border border-emerald-200"
    },
    {
      title: "Orders",
      description: "Track and manage orders",
      icon: <FiShoppingCart size={24} className="text-purple-600" />,
      link: "/orders",
      buttonText: "View Orders",
      color: "bg-gradient-to-br from-purple-50 to-purple-100 border border-purple-200"
    },
    {
      title: "Add New Product",
      description: "Create a new product listing",
      icon: <FiPlus size={24} className="text-orange-600" />,
      link: "/products/add",
      buttonText: "Add Product",
      color: "bg-gradient-to-br from-orange-50 to-orange-100 border border-orange-200"
    },
  ];

  const recentOrders = [
    { 
      id: 1, 
      customer: "Fatma Mohammed", 
      amount: "3,500 EGP", 
      status: "Pending", 
      date: "Feb 10, 2024", 
      items: 2,
      color: "from-amber-50 to-amber-100",
      borderColor: "border-amber-200",
      textColor: "text-amber-700",
      icon: <FaExclamationCircle className="text-amber-600" />
    },
    { 
      id: 2, 
      customer: "Roka Mohammed", 
      amount: "7,200 EGP", 
      status: "Completed", 
      date: "Feb 9, 2024", 
      items: 3,
      color: "from-emerald-50 to-emerald-100",
      borderColor: "border-emerald-200",
      textColor: "text-emerald-700",
      icon: <FiShoppingCart className="text-emerald-600" />
    },
    { 
      id: 3, 
      customer: "Zozo Mohamed", 
      amount: "4,566 EGP", 
      status: "Cancelled", 
      date: "Feb 8, 2024", 
      items: 1,
      color: "from-red-50 to-red-100",
      borderColor: "border-red-200",
      textColor: "text-red-700",
      icon: <FaExclamationCircle className="text-red-600" />
    },
    { 
      id: 4, 
      customer: "Hima Mohammed", 
      amount: "2,800 EGP", 
      status: "Pending", 
      date: "Feb 7, 2024", 
      items: 2,
      color: "from-amber-50 to-amber-100",
      borderColor: "border-amber-200",
      textColor: "text-amber-700",
      icon: <FaExclamationCircle className="text-amber-600" />
    },
  ];

  const bottomStatsCards = [
    {
      title: "New Customers",
      value: "8",
      icon: <FiUserPlus size={24} className="text-white" />,
      color: "info",
      trend: "+3",
      link: "/users",
      description: "This month",
      bgColor: "bg-gradient-to-br from-blue-500 to-blue-600"
    },
    {
      title: "Avg. Order Value",
      value: "EGP 1,850",
      icon: <FiShoppingBag size={24} className="text-white" />,
      color: "success",
      trend: "+5.2%",
      link: "/orders/analytics",
      description: "Last 30 days",
      bgColor: "bg-gradient-to-br from-emerald-500 to-emerald-600"
    },
    {
      title: "Low Stock Items",
      value: "12",
      icon: <FiAlertTriangle size={24} className="text-white" />,
      color: "warning",
      trend: "Attention",
      link: "/products?filter=low-stock",
      description: "Need restocking",
      bgColor: "bg-gradient-to-br from-amber-500 to-amber-600"
    },
  ];

  const statusColors = {
    Pending: "bg-amber-100 text-amber-800",
    Completed: "bg-emerald-100 text-emerald-800",
    Cancelled: "bg-red-100 text-red-800",
  };

  const statusCardColors = {
    Pending: {
      bg: "bg-gradient-to-br from-amber-50 to-amber-100",
      border: "border-amber-200",
      text: "text-amber-700",
      icon: "text-amber-600"
    },
    Completed: {
      bg: "bg-gradient-to-br from-emerald-50 to-emerald-100",
      border: "border-emerald-200",
      text: "text-emerald-700",
      icon: "text-emerald-600"
    },
    Cancelled: {
      bg: "bg-gradient-to-br from-red-50 to-red-100",
      border: "border-red-200",
      text: "text-red-700",
      icon: "text-red-600"
    }
  };

  return (
    <div>
      {/* Header */}
      <div className="mb-8">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-2xl font-bold text-gray-800">Dashboard Overview</h1>
            <div className="flex items-center gap-2 mt-2">
              <div className="flex items-center gap-1 text-emerald-600">
                <FiTrendingUp size={16} />
                <span className="text-sm font-medium">Store performance is up by 12% this month</span>
              </div>
              <span className="text-xs text-gray-400">•</span>
              <span className="text-sm text-gray-500">Updated just now</span>
            </div>
          </div>
          <button className="inline-flex items-center gap-2 bg-white border border-gray-200 text-gray-700 font-medium py-2 px-4 rounded-xl hover:bg-gray-50">
            <FiActivity size={16} />
            <span>Last 30 days</span>
          </button>
        </div>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
        {statsCards.map((card, index) => (
          <Card 
            key={index}
            title={card.title}
            value={card.value}
            icon={card.icon}
            color={card.color}
            link={card.link}
            trend={card.trend}
            description={card.description}
          />
        ))}
      </div>

      {/* Quick Actions & Chart Section */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-8">
        {/* Quick Actions */}
        <div className="lg:col-span-2">
          <h2 className="text-xl font-bold text-gray-800 mb-4 flex items-center gap-2">
            <FaChartLine size={20} className="text-primary" />
            Quick Actions
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {quickActions.map((item, index) => (
              <Link 
                key={index} 
                to={item.link}
                className={`${item.color} rounded-xl p-5 hover:shadow-lg transition-all duration-300 hover:scale-[1.02] group`}
              >
                <div className="flex items-start justify-between mb-3">
                  <div>
                    <h3 className="font-bold text-gray-800 group-hover:text-primary transition-colors">{item.title}</h3>
                    <p className="text-sm text-gray-600 mt-1">{item.description}</p>
                  </div>
                  <div className="p-2 bg-white rounded-lg shadow-sm group-hover:shadow-md transition-shadow">
                    {item.icon}
                  </div>
                </div>
                <div className="mt-4 text-sm font-medium text-gray-700 group-hover:text-primary flex items-center gap-1 transition-colors">
                  {item.buttonText}
                  <FiEye size={14} />
                </div>
              </Link>
            ))}
          </div>
        </div>

        {/* Mini Chart/Stats */}
        <div className="bg-gradient-to-br from-primary to-purple-600 rounded-xl p-6 text-white">
          <div className="flex items-center justify-between mb-6">
            <h3 className="font-bold text-lg">Sales Overview</h3>
            <FiBarChart2 size={20} />
          </div>
          
          <div className="space-y-4">
            <div>
              <p className="text-sm opacity-90">Today's Sales</p>
              <p className="text-2xl font-bold">EGP 2,450</p>
            </div>
            
            <div className="h-2 bg-white/20 rounded-full overflow-hidden">
              <div className="h-full bg-white w-3/4 rounded-full"></div>
            </div>
            
            <div className="flex justify-between text-sm">
              <span>Target: EGP 3,000</span>
              <span>82%</span>
            </div>
            
            <div className="pt-4 border-t border-white/20">
              <p className="text-sm opacity-90">This Week</p>
              <p className="text-lg font-bold mt-1">EGP 15,820</p>
              <p className="text-sm opacity-80 mt-1"> 18% from last week</p>
            </div>
          </div>
        </div>
      </div>

      {/* Recent Orders - Updated to Cards */}
      <div className="mb-8">
        <div className="flex justify-between items-center mb-6">
          <div>
            <h2 className="text-xl font-bold text-gray-800 flex items-center gap-2">
              <FaShoppingBagSolid size={20} className="text-primary" />
              Recent Orders
            </h2>
            <p className="text-gray-500 text-sm mt-1">Latest 4 orders from your store</p>
          </div>
          <Link 
            to="/orders" 
            className="text-primary hover:text-primary/80 font-medium flex items-center gap-2"
          >
            View All Orders
            <FiEye size={16} />
          </Link>
        </div>
        
        {/* Orders Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          {recentOrders.map(order => {
            const statusColor = statusCardColors[order.status];
            
            return (
              <Link 
                key={order.id} 
                to={`/orders/${order.id}`}
                className={`${statusColor.bg} ${statusColor.border} border rounded-xl p-4 hover:shadow-lg transition-all duration-300 hover:scale-[1.02] group`}
              >
                {/* Order Header */}
                <div className="flex justify-between items-start mb-3">
                  <div>
                    <div className="flex items-center gap-2 mb-1">
                      <div className={`p-2 rounded-lg ${statusColor.bg.replace('gradient-to-br ', '')} bg-opacity-50`}>
                        {order.icon}
                      </div>
                      <span className={`text-xs font-semibold px-2 py-1 rounded-full ${statusColors[order.status]}`}>
                        {order.status}
                      </span>
                    </div>
                    <h3 className="font-bold text-gray-800 text-lg">Order #{order.id}</h3>
                    <p className="text-sm text-gray-600">{order.customer}</p>
                  </div>
                  <FiChevronRight size={20} className={`${statusColor.text} opacity-0 group-hover:opacity-100 transition-opacity`} />
                </div>
                
                {/* Order Details */}
                <div className="space-y-3">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <FiDollarSign size={16} className={statusColor.text} />
                      <span className="text-sm text-gray-600">Amount</span>
                    </div>
                    <span className="font-bold text-gray-800">{order.amount}</span>
                  </div>
                  
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <FiCalendar size={16} className={statusColor.text} />
                      <span className="text-sm text-gray-600">Date</span>
                    </div>
                    <span className="font-medium text-gray-700">{order.date}</span>
                  </div>
                  
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <FiBox size={16} className={statusColor.text} />
                      <span className="text-sm text-gray-600">Items</span>
                    </div>
                    <span className="font-medium text-gray-700">{order.items} item{order.items > 1 ? 's' : ''}</span>
                  </div>
                </div>
                
                {/* View Details Link */}
                <div className="mt-4 pt-3 border-t border-gray-200 border-opacity-50">
                  <div className="text-sm font-medium flex items-center gap-2 justify-between">
                    <span className={statusColor.text}>View Details</span>
                    <FiEye size={14} className={statusColor.text} />
                  </div>
                </div>
              </Link>
            );
          })}
        </div>
      </div>

      {/* Bottom Stats - Updated to Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-8">
        {bottomStatsCards.map((card, index) => (
          <div 
            key={index} 
            className={`${card.bgColor} rounded-xl shadow-lg overflow-hidden group hover:shadow-xl transition-all duration-300 hover:scale-[1.02]`}
          >
            <div className="p-6 text-white">
              <div className="flex justify-between items-start mb-4">
                <div>
                  <p className="text-sm opacity-90 mb-1">{card.title}</p>
                  <p className="text-3xl font-bold">{card.value}</p>
                </div>
                <div className="p-3 bg-white/20 rounded-xl backdrop-blur-sm">
                  {card.icon}
                </div>
              </div>
              
              <div className="flex justify-between items-center mt-6">
                <div>
                  <p className="text-sm opacity-80">{card.description}</p>
                  {card.trend && (
                    <div className={`inline-flex items-center mt-2 px-3 py-1 rounded-full text-xs font-medium ${
                      card.color === 'success' ? 'bg-emerald-400/30 text-emerald-100' :
                      card.color === 'warning' ? 'bg-amber-400/30 text-amber-100' :
                      card.color === 'info' ? 'bg-blue-400/30 text-blue-100' : ''
                    }`}>
                      {card.trend}
                    </div>
                  )}
                </div>
                <Link 
                  to={card.link}
                  className="text-white hover:text-white/80 font-medium text-sm flex items-center gap-2 opacity-0 group-hover:opacity-100 transition-opacity"
                >
                  View
                  <FiEye size={14} />
                </Link>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}