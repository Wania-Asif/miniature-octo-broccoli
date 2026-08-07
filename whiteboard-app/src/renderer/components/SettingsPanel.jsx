import React from 'react';
import { X } from 'lucide-react';

const SettingsPanel = ({ darkMode, onDarkModeChange, showGrid, onShowGridChange, onClose }) => {
  return (
    <div className={`absolute top-16 right-4 w-80 ${
      darkMode ? 'bg-gray-800 border-gray-700' : 'bg-white/95 border-gray-200'
    } border rounded-2xl shadow-glass z-50 overflow-hidden animate-slide-in`}>
      {/* Header */}
      <div className={`flex items-center justify-between p-4 border-b ${
        darkMode ? 'border-gray-700' : 'border-gray-200'
      }`}>
        <h3 className={`font-semibold ${darkMode ? 'text-white' : 'text-gray-800'}`}>
          Settings
        </h3>
        <button
          onClick={onClose}
          className={`p-1 rounded-lg transition-colors ${
            darkMode ? 'hover:bg-gray-700 text-gray-400' : 'hover:bg-gray-100 text-gray-500'
          }`}
        >
          <X size={20} />
        </button>
      </div>

      {/* Content */}
      <div className="p-4 space-y-4">
        {/* Appearance */}
        <div>
          <h4 className={`text-sm font-medium mb-3 ${darkMode ? 'text-gray-300' : 'text-gray-700'}`}>
            Appearance
          </h4>
          
          <label className={`flex items-center justify-between p-3 rounded-xl cursor-pointer ${
            darkMode ? 'bg-gray-700 hover:bg-gray-650' : 'bg-sage-50 hover:bg-sage-100'
          } transition-colors`}>
            <span className={`text-sm ${darkMode ? 'text-gray-300' : 'text-gray-700'}`}>
              Dark Mode
            </span>
            <input
              type="checkbox"
              checked={darkMode}
              onChange={(e) => onDarkModeChange(e.target.checked)}
              className="w-5 h-5 accent-sage-500 rounded"
            />
          </label>

          <label className={`flex items-center justify-between p-3 rounded-xl cursor-pointer ${
            darkMode ? 'bg-gray-700 hover:bg-gray-650' : 'bg-sage-50 hover:bg-sage-100'
          } transition-colors`}>
            <span className={`text-sm ${darkMode ? 'text-gray-300' : 'text-gray-700'}`}>
              Show Grid
            </span>
            <input
              type="checkbox"
              checked={showGrid}
              onChange={(e) => onShowGridChange(e.target.checked)}
              className="w-5 h-5 accent-sage-500 rounded"
            />
          </label>
        </div>

        {/* Canvas Background */}
        <div>
          <h4 className={`text-sm font-medium mb-3 ${darkMode ? 'text-gray-300' : 'text-gray-700'}`}>
            Canvas Background
          </h4>
          <div className="grid grid-cols-4 gap-2">
            {['#fefdfb', '#f5f5f0', '#1f2937', '#1a1a2e'].map((color) => (
              <button
                key={color}
                className={`w-full aspect-square rounded-xl border-2 transition-transform hover:scale-105 ${
                  color === '#fefdfb' || color === '#f5f5f0' ? 'border-gray-300' : 'border-gray-600'
                }`}
                style={{ backgroundColor: color }}
              />
            ))}
          </div>
        </div>

        {/* Auto-save */}
        <div>
          <h4 className={`text-sm font-medium mb-3 ${darkMode ? 'text-gray-300' : 'text-gray-700'}`}>
            Auto-save
          </h4>
          <select className={`w-full p-2.5 rounded-xl text-sm ${
            darkMode
              ? 'bg-gray-700 text-gray-200 border-gray-600'
              : 'bg-white text-gray-700 border-gray-300'
          } border focus:outline-none focus:ring-2 focus:ring-sage-500`}>
            <option value="30">Every 30 seconds</option>
            <option value="60">Every minute</option>
            <option value="300">Every 5 minutes</option>
            <option value="0">Manual only</option>
          </select>
        </div>

        {/* Keyboard Shortcuts Info */}
        <div className={`p-3 rounded-xl ${darkMode ? 'bg-gray-700' : 'bg-sage-50'}`}>
          <h4 className={`text-sm font-medium mb-2 ${darkMode ? 'text-gray-300' : 'text-gray-700'}`}>
            Keyboard Shortcuts
          </h4>
          <div className={`text-xs space-y-1 ${darkMode ? 'text-gray-400' : 'text-gray-600'}`}>
            <div className="flex justify-between">
              <span>Undo</span>
              <kbd className={`px-2 py-0.5 rounded ${darkMode ? 'bg-gray-600' : 'bg-white border'}`}>Ctrl+Z</kbd>
            </div>
            <div className="flex justify-between">
              <span>Redo</span>
              <kbd className={`px-2 py-0.5 rounded ${darkMode ? 'bg-gray-600' : 'bg-white border'}`}>Ctrl+Y</kbd>
            </div>
            <div className="flex justify-between">
              <span>Save</span>
              <kbd className={`px-2 py-0.5 rounded ${darkMode ? 'bg-gray-600' : 'bg-white border'}`}>Ctrl+S</kbd>
            </div>
            <div className="flex justify-between">
              <span>Export</span>
              <kbd className={`px-2 py-0.5 rounded ${darkMode ? 'bg-gray-600' : 'bg-white border'}`}>Ctrl+E</kbd>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default SettingsPanel;
