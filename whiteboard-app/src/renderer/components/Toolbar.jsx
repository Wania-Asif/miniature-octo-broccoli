import React from 'react';
import { 
  Select, Pen, Eraser, Hand, Square, Circle, Type, Image as ImageIcon,
  Undo2, Redo2, Save, FolderOpen, Download, Settings, PanelLeft,
  ZoomIn, ZoomOut, Grid3X3, Moon, Sun, Palette
} from 'lucide-react';
import { handwritingStyles, colorPalette } from '../utils/constants';

const Toolbar = ({
  currentTool,
  onToolChange,
  currentColor,
  onColorChange,
  strokeWidth,
  onStrokeWidthChange,
  handwritingStyle,
  onHandwritingStyleChange,
  showGrid,
  onToggleGrid,
  zoom,
  onZoomIn,
  onZoomOut,
  onResetZoom,
  onUndo,
  onRedo,
  onSave,
  onLoad,
  onExport,
  onToggleSettings,
  onToggleSidebar,
  darkMode,
  canUndo,
  canRedo,
}) => {
  const tools = [
    { id: 'select', icon: Select, label: 'Select (V)' },
    { id: 'hand', icon: Hand, label: 'Pan (Space)' },
    { id: 'pen', icon: Pen, label: 'Pen (P)' },
    { id: 'marker', icon: Pen, label: 'Marker (M)' },
    { id: 'highlighter', icon: Pen, label: 'Highlighter (H)' },
    { id: 'eraser', icon: Eraser, label: 'Eraser (E)' },
  ];

  return (
    <div className={`glass ${darkMode ? 'bg-gray-800/80' : 'bg-white/80'} border-b ${darkMode ? 'border-gray-700' : 'border-gray-200'} px-4 py-2 flex items-center gap-3 shadow-soft z-50`}>
      {/* Sidebar Toggle */}
      <button
        onClick={onToggleSidebar}
        className={`p-2 rounded-xl transition-all ${darkMode ? 'hover:bg-gray-700 text-gray-300' : 'hover:bg-sage-100 text-gray-600'}`}
        title="Toggle Sidebar"
      >
        <PanelLeft size={20} />
      </button>

      <div className={`w-px h-8 ${darkMode ? 'bg-gray-700' : 'bg-gray-300'}`} />

      {/* Tools */}
      <div className="flex items-center gap-1">
        {tools.map((tool) => (
          <button
            key={tool.id}
            onClick={() => onToolChange(tool.id)}
            className={`p-2.5 rounded-xl transition-all ${
              currentTool === tool.id
                ? 'bg-sage-500 text-white shadow-md'
                : darkMode
                ? 'hover:bg-gray-700 text-gray-300'
                : 'hover:bg-sage-100 text-gray-600'
            }`}
            title={tool.label}
          >
            <tool.icon size={18} />
          </button>
        ))}
      </div>

      <div className={`w-px h-8 ${darkMode ? 'bg-gray-700' : 'bg-gray-300'}`} />

      {/* Color Picker */}
      <div className="flex items-center gap-2">
        <div className="flex items-center gap-1">
          {Object.entries(colorPalette).slice(0, 5).map(([name, colors]) => (
            <button
              key={name}
              onClick={() => onColorChange(colors[0])}
              className={`w-6 h-6 rounded-full transition-transform hover:scale-110 ${
                currentColor === colors[0] ? 'ring-2 ring-offset-2 ring-sage-500 scale-110' : ''
              }`}
              style={{ backgroundColor: colors[0] }}
              title={name}
            />
          ))}
        </div>
        <input
          type="color"
          value={currentColor}
          onChange={(e) => onColorChange(e.target.value)}
          className="w-8 h-8 rounded-lg cursor-pointer border-0"
        />
      </div>

      <div className={`w-px h-8 ${darkMode ? 'bg-gray-700' : 'bg-gray-300'}`} />

      {/* Stroke Width */}
      <div className="flex items-center gap-2">
        <span className={`text-xs ${darkMode ? 'text-gray-400' : 'text-gray-500'}`}>Width:</span>
        <input
          type="range"
          min="1"
          max="50"
          value={strokeWidth}
          onChange={(e) => onStrokeWidthChange(Number(e.target.value))}
          className="w-24 accent-sage-500"
        />
        <span className={`text-xs w-6 ${darkMode ? 'text-gray-400' : 'text-gray-500'}`}>{strokeWidth}</span>
      </div>

      <div className={`w-px h-8 ${darkMode ? 'bg-gray-700' : 'bg-gray-300'}`} />

      {/* Handwriting Style */}
      <select
        value={handwritingStyle}
        onChange={(e) => onHandwritingStyleChange(e.target.value)}
        className={`px-3 py-1.5 rounded-xl text-sm ${
          darkMode
            ? 'bg-gray-700 text-gray-200 border-gray-600'
            : 'bg-white text-gray-700 border-gray-300'
        } border focus:outline-none focus:ring-2 focus:ring-sage-500`}
      >
        {Object.entries(handwritingStyles).map(([key, style]) => (
          <option key={key} value={key}>
            {style.name}
          </option>
        ))}
      </select>

      <div className={`w-px h-8 ${darkMode ? 'bg-gray-700' : 'bg-gray-300'}`} />

      {/* History */}
      <div className="flex items-center gap-1">
        <button
          onClick={onUndo}
          disabled={!canUndo}
          className={`p-2 rounded-xl transition-all ${
            canUndo
              ? darkMode
                ? 'hover:bg-gray-700 text-gray-300'
                : 'hover:bg-sage-100 text-gray-600'
              : 'opacity-30 cursor-not-allowed'
          }`}
          title="Undo (Ctrl+Z)"
        >
          <Undo2 size={18} />
        </button>
        <button
          onClick={onRedo}
          disabled={!canRedo}
          className={`p-2 rounded-xl transition-all ${
            canRedo
              ? darkMode
                ? 'hover:bg-gray-700 text-gray-300'
                : 'hover:bg-sage-100 text-gray-600'
              : 'opacity-30 cursor-not-allowed'
          }`}
          title="Redo (Ctrl+Y)"
        >
          <Redo2 size={18} />
        </button>
      </div>

      <div className={`w-px h-8 ${darkMode ? 'bg-gray-700' : 'bg-gray-300'}`} />

      {/* File Operations */}
      <div className="flex items-center gap-1">
        <button
          onClick={onSave}
          className={`p-2 rounded-xl transition-all ${
            darkMode
              ? 'hover:bg-gray-700 text-gray-300'
              : 'hover:bg-sage-100 text-gray-600'
          }`}
          title="Save (Ctrl+S)"
        >
          <Save size={18} />
        </button>
        <button
          onClick={onLoad}
          className={`p-2 rounded-xl transition-all ${
            darkMode
              ? 'hover:bg-gray-700 text-gray-300'
              : 'hover:bg-sage-100 text-gray-600'
          }`}
          title="Open (Ctrl+O)"
        >
          <FolderOpen size={18} />
        </button>
        <button
          onClick={() => onExport('png')}
          className={`p-2 rounded-xl transition-all ${
            darkMode
              ? 'hover:bg-gray-700 text-gray-300'
              : 'hover:bg-sage-100 text-gray-600'
          }`}
          title="Export as PNG"
        >
          <Download size={18} />
        </button>
      </div>

      <div className={`w-px h-8 ${darkMode ? 'bg-gray-700' : 'bg-gray-300'}`} />

      {/* View Controls */}
      <div className="flex items-center gap-2">
        <button
          onClick={onToggleGrid}
          className={`p-2 rounded-xl transition-all ${
            showGrid
              ? 'bg-sage-500 text-white'
              : darkMode
              ? 'hover:bg-gray-700 text-gray-300'
              : 'hover:bg-sage-100 text-gray-600'
          }`}
          title="Toggle Grid"
        >
          <Grid3X3 size={18} />
        </button>
        <button
          onClick={onZoomOut}
          className={`p-2 rounded-xl transition-all ${
            darkMode
              ? 'hover:bg-gray-700 text-gray-300'
              : 'hover:bg-sage-100 text-gray-600'
          }`}
          title="Zoom Out"
        >
          <ZoomOut size={18} />
        </button>
        <span className={`text-sm w-12 text-center ${darkMode ? 'text-gray-300' : 'text-gray-600'}`}>
          {Math.round(zoom * 100)}%
        </span>
        <button
          onClick={onZoomIn}
          className={`p-2 rounded-xl transition-all ${
            darkMode
              ? 'hover:bg-gray-700 text-gray-300'
              : 'hover:bg-sage-100 text-gray-600'
          }`}
          title="Zoom In"
        >
          <ZoomIn size={18} />
        </button>
      </div>

      <div className="flex-1" />

      {/* Theme Toggle & Settings */}
      <div className="flex items-center gap-2">
        <button
          onClick={() => window.dispatchEvent(new CustomEvent('toggle-theme'))}
          className={`p-2 rounded-xl transition-all ${
            darkMode
              ? 'hover:bg-gray-700 text-yellow-400'
              : 'hover:bg-sage-100 text-gray-600'
          }`}
          title="Toggle Dark Mode"
        >
          {darkMode ? <Sun size={18} /> : <Moon size={18} />}
        </button>
        <button
          onClick={onToggleSettings}
          className={`p-2 rounded-xl transition-all ${
            darkMode
              ? 'hover:bg-gray-700 text-gray-300'
              : 'hover:bg-sage-100 text-gray-600'
          }`}
          title="Settings"
        >
          <Settings size={18} />
        </button>
      </div>
    </div>
  );
};

export default Toolbar;
