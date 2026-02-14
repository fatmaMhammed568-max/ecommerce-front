import { Link } from 'react-router-dom';
import { FiTrendingUp, FiTrendingDown, FiChevronRight } from 'react-icons/fi';

// تعريف الألوان برا الكومبوننت
const colors = {
  primary: "bg-gradient-to-r from-indigo-500 to-purple-600",
  success: "bg-gradient-to-r from-emerald-500 to-teal-600",
  warning: "bg-gradient-to-r from-amber-500 to-orange-500",
  danger: "bg-gradient-to-r from-rose-500 to-pink-600",
};

// دالة مساعدة لجلب اللون
const getColorClass = (colorKey) => {
  return colors[colorKey] || colors.primary;
};

// الكومبوننت الداخلي
const CardContent = ({ 
  title = "", 
  value = "", 
  icon = null, 
  color = "primary", 
  link = null, 
  trend = "", 
  description = null 
}) => {
  return (
    <div className="bg-white rounded-xl border border-gray-100 shadow-lg p-6 hover:shadow-xl transition-all duration-300 cursor-pointer group">
      <div className="flex items-center justify-between mb-4">
        <div>
          <p className="text-gray-500 text-sm font-medium">{title}</p>
          <h3 className="text-3xl font-bold text-gray-800 mt-2">{value}</h3>
          {description && (
            <p className="text-xs text-gray-400 mt-1">{description}</p>
          )}
          {trend && (
            <div className="flex items-center gap-1 mt-2">
              {trend.includes('+') ? (
                <FiTrendingUp size={14} className="text-emerald-500" />
              ) : (
                <FiTrendingDown size={14} className="text-red-500" />
              )}
              <span className={`text-sm font-medium ${trend.includes('+') ? 'text-emerald-600' : 'text-red-600'}`}>
                {trend}
              </span>
              <span className="text-gray-400 text-xs ml-1">from last month</span>
            </div>
          )}
        </div>
        <div className={`${getColorClass(color)} p-4 rounded-xl shadow-lg group-hover:scale-110 transition-transform duration-300`}>
          {icon}
        </div>
      </div>
      <div className="text-xs text-gray-400 flex items-center justify-between pt-4 border-t border-gray-100">
        <span>Updated today</span>
        {link && (
          <span className="text-primary text-sm font-medium flex items-center gap-1 group-hover:gap-2 transition-all">
            View Details
            <FiChevronRight size={14} className="group-hover:translate-x-1 transition-transform" />
          </span>
        )}
      </div>
    </div>
  );
};

// المكون الرئيسي
export default function Card({ 
  title = "", 
  value = "", 
  icon = null, 
  color = "primary", 
  link = null, 
  trend = "", 
  description = null 
}) {
  if (link) {
    return (
      <Link to={link} className="block">
        <CardContent 
          title={title}
          value={value}
          icon={icon}
          color={color}
          link={link}
          trend={trend}
          description={description}
        />
      </Link>
    );
  }

  return (
    <CardContent 
      title={title}
      value={value}
      icon={icon}
      color={color}
      link={link}
      trend={trend}
      description={description}
    />
  );
}