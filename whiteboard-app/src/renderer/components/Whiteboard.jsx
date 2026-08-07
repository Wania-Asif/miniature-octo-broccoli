import React, { useState, useEffect, useRef, useCallback } from 'react';
import { fabric } from 'fabric';
import { handwritingStyles, colorPalette, defaultTools, canvasSettings, keyboardShortcuts } from '../utils/constants';
import { analyzeTextStructure, createHandwrittenTextObject } from '../utils/handwritingEngine';
import Toolbar from './Toolbar';
import Canvas from './Canvas';
import Sidebar from './Sidebar';
import MiniMap from './MiniMap';
import SettingsPanel from './SettingsPanel';
import '../styles/index.css';

const Whiteboard = () => {
  const canvasRef = useRef(null);
  const fabricCanvasRef = useRef(null);
  const [currentTool, setCurrentTool] = useState('select');
  const [currentColor, setCurrentColor] = useState('#2d2d2d');
  const [strokeWidth, setStrokeWidth] = useState(2);
  const [handwritingStyle, setHandwritingStyle] = useState('print');
  const [showGrid, setShowGrid] = useState(true);
  const [zoom, setZoom] = useState(1);
  const [selectedObjects, setSelectedObjects] = useState([]);
  const [history, setHistory] = useState([]);
  const [historyIndex, setHistoryIndex] = useState(-1);
  const [darkMode, setDarkMode] = useState(false);
  const [showSettings, setShowSettings] = useState(false);
  const [showSidebar, setShowSidebar] = useState(true);
  const [pages, setPages] = useState([{ id: 1, name: 'Page 1' }]);
  const [currentPage, setCurrentPage] = useState(1);
  const [textInput, setTextInput] = useState({ visible: false, x: 0, y: 0, value: '' });

  // Initialize canvas
  useEffect(() => {
    if (canvasRef.current && !fabricCanvasRef.current) {
      const canvas = new fabric.Canvas(canvasRef.current, {
        width: window.innerWidth - (showSidebar ? 300 : 0),
        height: window.innerHeight,
        backgroundColor: canvasSettings.backgroundColor,
        selection: true,
        preserveObjectStacking: true,
      });

      fabricCanvasRef.current = canvas;

      // Add grid
      if (showGrid) {
        drawGrid(canvas);
      }

      // Event listeners
      canvas.on('selection:created', handleSelection);
      canvas.on('selection:updated', handleSelection);
      canvas.on('selection:cleared', () => setSelectedObjects([]));
      canvas.on('object:modified', saveState);
      canvas.on('object:added', saveState);
      canvas.on('object:removed', saveState);

      // Keyboard shortcuts
      const handleKeyDown = (e) => {
        if (e.target.tagName === 'INPUT' || e.target.tagName === 'TEXTAREA') return;

        const key = `${e.ctrlKey || e.metaKey ? 'Ctrl+' : ''}${e.shiftKey ? 'Shift+' : ''}${e.key}`;
        
        Object.entries(keyboardShortcuts).forEach(([action, shortcuts]) => {
          if (shortcuts.includes(key)) {
            e.preventDefault();
            handleShortcut(action);
          }
        });
      };

      window.addEventListener('keydown', handleKeyDown);

      // Handle resize
      const handleResize = () => {
        canvas.setWidth(window.innerWidth - (showSidebar ? 300 : 0));
        canvas.setHeight(window.innerHeight);
        canvas.renderAll();
      };

      window.addEventListener('resize', handleResize);

      // Initial state save
      saveState();

      return () => {
        window.removeEventListener('keydown', handleKeyDown);
        window.removeEventListener('resize', handleResize);
        canvas.dispose();
      };
    }
  }, [showSidebar]);

  // Toggle grid
  useEffect(() => {
    if (fabricCanvasRef.current) {
      const gridObjects = fabricCanvasRef.current.getObjects().filter(obj => obj.isGrid);
      if (showGrid && gridObjects.length === 0) {
        drawGrid(fabricCanvasRef.current);
      } else if (!showGrid) {
        gridObjects.forEach(obj => fabricCanvasRef.current.remove(obj));
        fabricCanvasRef.current.sendToBack(fabricCanvasRef.current.backgroundImage);
      }
    }
  }, [showGrid]);

  const drawGrid = (canvas) => {
    const gridSize = canvasSettings.gridSize;
    const width = canvas.width;
    const height = canvas.height;
    const gridColor = darkMode ? '#404040' : canvasSettings.gridColor;

    // Remove existing grid
    const existingGrid = canvas.getObjects().filter(obj => obj.isGrid);
    existingGrid.forEach(obj => canvas.remove(obj));

    // Draw vertical lines
    for (let x = 0; x <= width; x += gridSize) {
      const line = new fabric.Line([x, 0, x, height], {
        stroke: gridColor,
        strokeWidth: 0.5,
        selectable: false,
        evented: false,
        isGrid: true,
      });
      canvas.add(line);
      canvas.sendToBack(line);
    }

    // Draw horizontal lines
    for (let y = 0; y <= height; y += gridSize) {
      const line = new fabric.Line([0, y, width, y], {
        stroke: gridColor,
        strokeWidth: 0.5,
        selectable: false,
        evented: false,
        isGrid: true,
      });
      canvas.add(line);
      canvas.sendToBack(line);
    }
  };

  const handleSelection = (e) => {
    if (e.selected) {
      setSelectedObjects(e.selected);
    }
  };

  const saveState = useCallback(() => {
    if (!fabricCanvasRef.current) return;
    
    const newState = JSON.stringify(fabricCanvasRef.current.toJSON());
    const newHistory = history.slice(0, historyIndex + 1);
    newHistory.push(newState);
    
    // Limit history size
    if (newHistory.length > 50) {
      newHistory.shift();
    }
    
    setHistory(newHistory);
    setHistoryIndex(newHistory.length - 1);
    
    // Auto-save
    localStorage.setItem('whiteboard-autosave', newState);
  }, [history, historyIndex]);

  const handleShortcut = (action) => {
    const canvas = fabricCanvasRef.current;
    if (!canvas) return;

    switch (action) {
      case 'undo':
        if (historyIndex > 0) {
          setHistoryIndex(historyIndex - 1);
          canvas.loadFromJSON(history[historyIndex - 1], () => canvas.renderAll());
        }
        break;
      case 'redo':
        if (historyIndex < history.length - 1) {
          setHistoryIndex(historyIndex + 1);
          canvas.loadFromJSON(history[historyIndex + 1], () => canvas.renderAll());
        }
        break;
      case 'save':
        saveProject();
        break;
      case 'delete':
        canvas.getActiveObjects().forEach(obj => canvas.remove(obj));
        canvas.discardActiveObject();
        canvas.renderAll();
        break;
      case 'copy':
        copyObjects();
        break;
      case 'paste':
        pasteObjects();
        break;
      case 'duplicate':
        duplicateObjects();
        break;
      case 'zoomIn':
        setZoom(prev => Math.min(canvasSettings.maxZoom, prev + canvasSettings.zoomStep));
        canvas.setZoom(Math.min(canvasSettings.maxZoom, zoom + canvasSettings.zoomStep));
        break;
      case 'zoomOut':
        setZoom(prev => Math.max(canvasSettings.minZoom, prev - canvasSettings.zoomStep));
        canvas.setZoom(Math.max(canvasSettings.minZoom, zoom - canvasSettings.zoomStep));
        break;
      case 'resetZoom':
        setZoom(1);
        canvas.setZoom(1);
        canvas.absolutePan({ x: 0, y: 0 });
        break;
      case 'toggleGrid':
        setShowGrid(!showGrid);
        break;
      case 'toggleDarkMode':
        setDarkMode(!darkMode);
        break;
      default:
        break;
    }
  };

  const addText = (text, style = {}) => {
    const canvas = fabricCanvasRef.current;
    if (!canvas) return;

    const { x = 100, y = 100, fontSize = 24, color = currentColor } = style;
    const styleConfig = handwritingStyles[handwritingStyle];

    const textObj = new fabric.IText(text, {
      left: x,
      top: y,
      fontFamily: styleConfig.fontFamily,
      fontSize: fontSize,
      fill: color,
      fontWeight: styleConfig.fontWeight,
    });

    canvas.add(textObj);
    canvas.setActiveObject(textObj);
    saveState();
  };

  const addHandwrittenText = (text, options = {}) => {
    const canvas = fabricCanvasRef.current;
    if (!canvas) return;

    const structure = analyzeTextStructure(text);
    let yPos = options.y || 100;
    const xPos = options.x || 100;

    // Add title
    if (structure.title) {
      addText(structure.title.text, { x: xPos, y: yPos, fontSize: 36, color: currentColor });
      yPos += 60;
    }

    // Add headings and paragraphs
    structure.headings.forEach((heading) => {
      addText(heading.text, { x: xPos, y: yPos, fontSize: 28, color: currentColor });
      yPos += 45;
    });

    structure.paragraphs.forEach((para) => {
      addText(para.text, { x: xPos, y: yPos, fontSize: 22, color: currentColor });
      yPos += 40;
    });

    // Add lists
    structure.lists.forEach((list) => {
      list.items.forEach((item, index) => {
        addText(`• ${item}`, { x: xPos, y: yPos + index * 35, fontSize: 22, color: currentColor });
      });
      yPos += list.items.length * 35 + 20;
    });

    saveState();
  };

  const copyObjects = () => {
    const canvas = fabricCanvasRef.current;
    if (!canvas) return;
    
    const selected = canvas.getActiveObjects();
    if (selected.length > 0) {
      clipboardData = JSON.stringify(selected.map(obj => obj.toJSON()));
    }
  };

  const pasteObjects = () => {
    const canvas = fabricCanvasRef.current;
    if (!canvas || !clipboardData) return;

    const objects = JSON.parse(clipboardData);
    objects.forEach((objData, index) => {
      fabric.util.enlivenObjects([objData], (enlivenedObjects) => {
        enlivenedObjects.forEach(enlivenedObj => {
          enlivenedObj.set({
            left: enlivenedObj.left + 20 + index * 5,
            top: enlivenedObj.top + 20 + index * 5,
          });
          canvas.add(enlivenedObj);
        });
        canvas.renderAll();
      });
    });
  };

  const duplicateObjects = () => {
    const canvas = fabricCanvasRef.current;
    if (!canvas) return;

    canvas.getActiveObjects().forEach(obj => {
      obj.clone(cloned => {
        cloned.set({
          left: cloned.left + 20,
          top: cloned.top + 20,
        });
        canvas.add(cloned);
      });
    });
    canvas.renderAll();
    saveState();
  };

  const saveProject = async () => {
    const canvas = fabricCanvasRef.current;
    if (!canvas) return;

    const data = {
      pages: [{ id: currentPage, objects: canvas.toJSON() }],
      settings: { showGrid, darkMode, zoom },
    };

    if (window.electronAPI) {
      await window.electronAPI.saveFile(data);
    } else {
      const blob = new Blob([JSON.stringify(data)], { type: 'application/json' });
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = 'whiteboard.json';
      a.click();
      URL.revokeObjectURL(url);
    }
  };

  const loadProject = async () => {
    const canvas = fabricCanvasRef.current;
    if (!canvas) return;

    let data;
    if (window.electronAPI) {
      const result = await window.electronAPI.openFile();
      if (result.success) {
        data = result.data;
      }
    }

    if (data && data.pages) {
      canvas.loadFromJSON(data.pages[0].objects, () => {
        canvas.renderAll();
        setShowGrid(data.settings?.showGrid ?? true);
        setDarkMode(data.settings?.darkMode ?? false);
        setZoom(data.settings?.zoom ?? 1);
      });
    }
  };

  const exportCanvas = async (format = 'png') => {
    const canvas = fabricCanvasRef.current;
    if (!canvas) return;

    if (format === 'png' || format === 'jpeg') {
      const dataUrl = canvas.toDataURL({
        format: format,
        quality: 1,
        multiplier: 2,
      });

      if (window.electronAPI) {
        await window.electronAPI.exportImage(dataUrl);
      } else {
        const link = document.createElement('a');
        link.download = `whiteboard.${format}`;
        link.href = dataUrl;
        link.click();
      }
    }
  };

  const changeTool = (tool) => {
    setCurrentTool(tool);
    const canvas = fabricCanvasRef.current;
    if (!canvas) return;

    canvas.isDrawingMode = ['pen', 'marker', 'pencil', 'highlighter'].includes(tool);
    
    if (canvas.isDrawingMode) {
      const toolSettings = defaultTools[tool];
      canvas.freeDrawingBrush = new fabric.PencilBrush(canvas);
      canvas.freeDrawingBrush.color = toolSettings.color;
      canvas.freeDrawingBrush.width = toolSettings.strokeWidth;
    }

    canvas.selection = tool === 'select';
    canvas.defaultCursor = tool === 'hand' ? 'grab' : 'default';
  };

  const updateColor = (color) => {
    setCurrentColor(color);
    const canvas = fabricCanvasRef.current;
    if (!canvas || !canvas.getActiveObject()) return;

    const activeObj = canvas.getActiveObject();
    if (activeObj.type === 'i-text' || activeObj.type === 'text') {
      activeObj.set('fill', color);
    } else {
      activeObj.set('stroke', color);
    }
    canvas.renderAll();
  };

  return (
    <div className={`flex h-screen w-screen overflow-hidden ${darkMode ? 'bg-gray-900' : 'bg-cream-100'}`}>
      {/* Sidebar */}
      {showSidebar && (
        <Sidebar
          pages={pages}
          currentPage={currentPage}
          onPageSelect={setCurrentPage}
          onNewPage={() => {
            const newPage = { id: Date.now(), name: `Page ${pages.length + 1}` };
            setPages([...pages, newPage]);
          }}
          darkMode={darkMode}
        />
      )}

      {/* Main Content */}
      <div className="flex-1 flex flex-col relative">
        {/* Toolbar */}
        <Toolbar
          currentTool={currentTool}
          onToolChange={changeTool}
          currentColor={currentColor}
          onColorChange={updateColor}
          strokeWidth={strokeWidth}
          onStrokeWidthChange={setStrokeWidth}
          handwritingStyle={handwritingStyle}
          onHandwritingStyleChange={setHandwritingStyle}
          showGrid={showGrid}
          onToggleGrid={() => setShowGrid(!showGrid)}
          zoom={zoom}
          onZoomIn={() => handleShortcut('zoomIn')}
          onZoomOut={() => handleShortcut('zoomOut')}
          onResetZoom={() => handleShortcut('resetZoom')}
          onUndo={() => historyIndex > 0 && handleShortcut('undo')}
          onRedo={() => historyIndex < history.length - 1 && handleShortcut('redo')}
          onSave={saveProject}
          onLoad={loadProject}
          onExport={exportCanvas}
          onToggleSettings={() => setShowSettings(!showSettings)}
          onToggleSidebar={() => setShowSidebar(!showSidebar)}
          darkMode={darkMode}
          canUndo={historyIndex > 0}
          canRedo={historyIndex < history.length - 1}
        />

        {/* Canvas */}
        <div className="flex-1 relative overflow-hidden">
          <canvas ref={canvasRef} className="w-full h-full" />
          
          {/* Mini Map */}
          <MiniMap 
            canvas={fabricCanvasRef.current}
            zoom={zoom}
            darkMode={darkMode}
          />
        </div>

        {/* Settings Panel */}
        {showSettings && (
          <SettingsPanel
            darkMode={darkMode}
            onDarkModeChange={setDarkMode}
            showGrid={showGrid}
            onShowGridChange={setShowGrid}
            onClose={() => setShowSettings(false)}
          />
        )}
      </div>
    </div>
  );
};

export default Whiteboard;
