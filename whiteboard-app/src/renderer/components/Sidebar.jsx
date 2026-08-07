import React from 'react';
import { FileText, Plus, MoreVertical } from 'lucide-react';

const Sidebar = ({ pages, currentPage, onPageSelect, onNewPage, darkMode }) => {
  return (
    <div className={`w-72 ${darkMode ? 'bg-gray-800 border-gray-700' : 'bg-white/90 border-gray-200'} border-r flex flex-col shadow-soft z-40`}>
      {/* Header */}
      <div className={`p-4 border-b ${darkMode ? 'border-gray-700' : 'border-gray-200'}`}>
        <h2 className={`text-lg font-semibold ${darkMode ? 'text-white' : 'text-gray-800'}`}>
          Pages
        </h2>
      </div>

      {/* Page List */}
      <div className="flex-1 overflow-y-auto p-3 space-y-2">
        {pages.map((page) => (
          <button
            key={page.id}
            onClick={() => onPageSelect(page.id)}
            className={`w-full p-3 rounded-xl flex items-center gap-3 transition-all ${
              currentPage === page.id
                ? darkMode
                  ? 'bg-sage-600 text-white'
                  : 'bg-sage-500 text-white shadow-md'
                : darkMode
                ? 'hover:bg-gray-700 text-gray-300'
                : 'hover:bg-sage-100 text-gray-700'
            }`}
          >
            <FileText size={18} />
            <span className="flex-1 text-left truncate">{page.name}</span>
            <MoreVertical size={16} className="opacity-50" />
          </button>
        ))}
      </div>

      {/* New Page Button */}
      <div className={`p-4 border-t ${darkMode ? 'border-gray-700' : 'border-gray-200'}`}>
        <button
          onClick={onNewPage}
          className={`w-full p-3 rounded-xl flex items-center justify-center gap-2 transition-all ${
            darkMode
              ? 'bg-gray-700 hover:bg-gray-600 text-gray-200'
              : 'bg-sage-100 hover:bg-sage-200 text-sage-700'
          }`}
        >
          <Plus size={18} />
          <span>New Page</span>
        </button>
      </div>

      {/* Quick Tips */}
      <div className={`p-4 border-t ${darkMode ? 'border-gray-700 bg-gray-850' : 'border-gray-200 bg-sage-50'}`}>
        <h3 className={`text-xs font-semibold mb-2 ${darkMode ? 'text-gray-400' : 'text-gray-600'}`}>
          Quick Tips
        </h3>
        <ul className={`text-xs space-y-1 ${darkMode ? 'text-gray-500' : 'text-gray-500'}`}>
          <li>• Press V for Select tool</li>
          <li>• Press P for Pen</li>
          <li>• Press Space to pan</li>
          <li>• Ctrl+Z to undo</li>
          <li>• Scroll to zoom</li>
        </ul>
      </div>
    </div>
  );
};

export default Sidebar;
