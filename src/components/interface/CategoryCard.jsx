import { Link } from 'react-router-dom';
import { 
  ShoppingBagIcon,
  StarIcon,
  TagIcon 
} from '@heroicons/react/24/outline';

const CategoryCard = ({ category }) => {
  const Icon = category.icon;
  
  return (
    <Link 
      to={`/categories/${category.slug}`}
      className="group relative block h-full"
    >
      <div className="relative h-full bg-white dark:bg-gray-900/50 backdrop-blur-xl rounded-3xl border border-gray-100 dark:border-gray-800 hover:border-indigo-200 dark:hover:border-indigo-800 transition-all duration-500 hover:shadow-2xl hover:-translate-y-2 overflow-hidden flex flex-col">
        
        {/* Gradient Overlay on Hover */}
        <div className={`absolute inset-0 bg-gradient-to-br ${category.bgGradient} opacity-0 group-hover:opacity-100 transition-opacity duration-500`} />
        
        {/* Image Container - Fixed Aspect Ratio */}
        <div className="relative w-full pt-[100%] overflow-hidden">
          <img
            src={category.image}
            alt={category.name}
            className="absolute inset-0 w-full h-full object-cover transform group-hover:scale-110 transition-transform duration-700"
          />
          
          {/* Icon Overlay */}
          <div className={`absolute top-4 left-4 w-12 h-12 bg-gradient-to-br ${category.gradient} rounded-2xl flex items-center justify-center text-white shadow-xl transform group-hover:scale-110 group-hover:rotate-6 transition-all duration-500`}>
            <Icon />
          </div>
          
          {/* Discount Badge */}
          {category.discount && (
            <div className="absolute top-4 right-4">
              <span className="px-3 py-1.5 bg-gradient-to-r from-red-500 to-pink-500 text-white text-xs font-bold rounded-full shadow-lg">
                -{category.discount}%
              </span>
            </div>
          )}
        </div>

        {/* Content - Flex Grow */}
        <div className="relative p-5 flex-1 flex flex-col">
          {/* Title and Product Count */}
          <div className="flex items-center justify-between mb-2">
            <h3 className="text-xl font-bold text-gray-900 dark:text-white group-hover:text-indigo-600 dark:group-hover:text-indigo-400 transition-colors">
              {category.name}
            </h3>
            <span className="text-sm px-2 py-1 bg-gray-100 dark:bg-gray-800 rounded-lg text-gray-600 dark:text-gray-400">
              {category.productCount} items
            </span>
          </div>

          {/* Description - Fixed Height */}
          <p className="text-sm text-gray-600 dark:text-gray-400 mb-4 line-clamp-2 min-h-[2.5rem]">
            {category.description}
          </p>

          {/* Rating and Price - Fixed Height */}
          <div className="flex items-center justify-between mb-4 min-h-[1.5rem]">
            <div className="flex items-center gap-1">
              <StarIcon className="w-4 h-4 text-yellow-400 fill-current" />
              <span className="text-sm font-semibold text-gray-900 dark:text-white">
                {category.rating}
              </span>
            </div>
            <span className="text-sm text-gray-600 dark:text-gray-400">
              Avg. EGP {category.avgPrice.toLocaleString()}
            </span>
          </div>

          {/* Subcategories */}
          <div className="flex flex-wrap gap-2 mb-4">
            {category.subcategories.slice(0, 3).map((sub, idx) => (
              <span 
                key={idx}
                className="px-2 py-1 bg-gray-100 dark:bg-gray-800 rounded-lg text-xs text-gray-600 dark:text-gray-400"
              >
                {sub}
              </span>
            ))}
            {category.subcategories.length > 3 && (
              <span className="px-2 py-1 bg-gray-100 dark:bg-gray-800 rounded-lg text-xs text-gray-600 dark:text-gray-400">
                +{category.subcategories.length - 3}
              </span>
            )}
          </div>

          {/* Button - mt-auto عشان دايماً في الآخر */}
          <div className="mt-auto">
            <button className="w-full py-3 bg-gradient-to-r from-indigo-600 to-purple-600 text-white font-medium rounded-xl hover:from-indigo-700 hover:to-purple-700 transition-all duration-300 transform group-hover:scale-[1.02] shadow-lg group-hover:shadow-indigo-500/25 flex items-center justify-center gap-2">
              <ShoppingBagIcon className="w-4 h-4" />
              <span>Shop Now</span>
            </button>
          </div>
        </div>
      </div>
    </Link>
  );
};

export default CategoryCard;