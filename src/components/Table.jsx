import { FiChevronRight } from 'react-icons/fi';

export default function Table({ headers, children, title, actionButton }) {
  return (
    <div className="bg-white rounded-xl shadow-lg border border-gray-100 overflow-hidden">
      {/* Table Header */}
      {(title || actionButton) && (
        <div className="px-6 py-4 border-b border-gray-100 flex justify-between items-center">
          {title && <h3 className="text-lg font-semibold text-gray-800">{title}</h3>}
          {actionButton && actionButton}
        </div>
      )}
      
      {/* Table */}
      <div className="overflow-x-auto">
        <table className="w-full">
          <thead>
            <tr className="bg-gray-50 border-b border-gray-100">
              {headers.map((h, i) => (
                <th 
                  key={i} 
                  className="text-left py-4 px-6 text-sm font-semibold text-gray-700 uppercase tracking-wider"
                >
                  {h}
                </th>
              ))}
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-100">
            {children}
          </tbody>
        </table>
      </div>

      {/* Table Footer */}
      <div className="px-6 py-4 border-t border-gray-100 bg-gray-50 flex justify-between items-center">
        <p className="text-sm text-gray-500">Showing 1-10 of 45 results</p>
        <div className="flex items-center gap-2">
          <button className="px-3 py-1.5 text-sm text-gray-600 hover:bg-gray-200 rounded-lg">
            Previous
          </button>
          <button className="px-3 py-1.5 bg-primary text-white text-sm rounded-lg">
            1
          </button>
          <button className="px-3 py-1.5 text-sm text-gray-600 hover:bg-gray-200 rounded-lg">
            2
          </button>
          <button className="px-3 py-1.5 text-sm text-gray-600 hover:bg-gray-200 rounded-lg">
            3
          </button>
          <button className="flex items-center gap-1 px-3 py-1.5 text-sm text-gray-600 hover:bg-gray-200 rounded-lg">
            Next
            <FiChevronRight size={14} />
          </button>
        </div>
      </div>
    </div>
  );
}