// Handwriting style definitions for text-to-handwriting conversion
export const handwritingStyles = {
  print: {
    name: 'Print',
    fontFamily: 'Dancing Script',
    fontWeight: 400,
    slant: 0,
    variability: 0.05,
    spacing: 1.2,
    baseline: 0.02,
  },
  semiCursive: {
    name: 'Semi-Cursive',
    fontFamily: 'Dancing Script',
    fontWeight: 500,
    slant: 5,
    variability: 0.08,
    spacing: 1.1,
    baseline: 0.03,
  },
  cursive: {
    name: 'Cursive',
    fontFamily: 'Great Vibes',
    fontWeight: 400,
    slant: 10,
    variability: 0.1,
    spacing: 0.9,
    baseline: 0.04,
  },
  marker: {
    name: 'Marker',
    fontFamily: 'Caveat',
    fontWeight: 600,
    slant: 3,
    variability: 0.06,
    spacing: 1.0,
    baseline: 0.02,
  },
  fountainPen: {
    name: 'Fountain Pen',
    fontFamily: 'Dancing Script',
    fontWeight: 500,
    slant: 8,
    variability: 0.07,
    spacing: 1.15,
    baseline: 0.035,
  },
  pencil: {
    name: 'Pencil',
    fontFamily: 'Quicksand',
    fontWeight: 300,
    slant: 2,
    variability: 0.12,
    spacing: 1.25,
    baseline: 0.05,
  },
  brushPen: {
    name: 'Brush Pen',
    fontFamily: 'Dancing Script',
    fontWeight: 700,
    slant: 6,
    variability: 0.09,
    spacing: 1.0,
    baseline: 0.03,
  },
  chalk: {
    name: 'Chalk',
    fontFamily: 'Caveat',
    fontWeight: 500,
    slant: 4,
    variability: 0.15,
    spacing: 1.1,
    baseline: 0.06,
  },
};

// Color palette inspired by floral theme
export const colorPalette = {
  sage: ['#7a9a7a', '#637f63', '#506650', '#435243'],
  lavender: ['#b785cd', '#a66cc2', '#9156b3', '#7a4a96'],
  softblue: ['#8baed5', '#6e96c7', '#5680b9', '#4a6b9a'],
  cream: ['#e5cca0', '#d9b785', '#c9a06e', '#a8855c'],
  blush: ['#ec8d9b', '#e3697b', '#d64a5f', '#b53d50'],
  mint: ['#75c89f', '#56b587', '#429d71', '#38805d'],
  peach: ['#ffa073', '#ff8351', '#fa6636', '#cf502d'],
  black: ['#2d2d2d', '#404040', '#525252'],
  blue: ['#1e40af', '#1e3a8a', '#172554'],
  red: ['#dc2626', '#b91c1c', '#991b1b'],
  green: ['#16a34a', '#15803d', '#166534'],
};

// Default tool settings
export const defaultTools = {
  pen: {
    color: '#2d2d2d',
    strokeWidth: 2,
    opacity: 1,
  },
  marker: {
    color: '#8baed5',
    strokeWidth: 8,
    opacity: 0.5,
  },
  highlighter: {
    color: '#f5ebd6',
    strokeWidth: 15,
    opacity: 0.4,
  },
  pencil: {
    color: '#637f63',
    strokeWidth: 1.5,
    opacity: 0.8,
  },
  eraser: {
    size: 20,
  },
};

// Keyboard shortcuts
export const keyboardShortcuts = {
  undo: ['Ctrl+Z', 'Cmd+Z'],
  redo: ['Ctrl+Y', 'Ctrl+Shift+Z', 'Cmd+Shift+Z'],
  save: ['Ctrl+S', 'Cmd+S'],
  open: ['Ctrl+O', 'Cmd+O'],
  export: ['Ctrl+E', 'Cmd+E'],
  select: ['V'],
  pen: ['P'],
  marker: ['M'],
  highlighter: ['H'],
  eraser: ['E'],
  hand: ['Space'],
  zoomIn: ['Ctrl+=', 'Cmd+='],
  zoomOut: ['Ctrl+-', 'Cmd+-'],
  resetZoom: ['Ctrl+0', 'Cmd+0'],
  delete: ['Delete', 'Backspace'],
  duplicate: ['Ctrl+D', 'Cmd+D'],
  group: ['Ctrl+G', 'Cmd+G'],
  ungroup: ['Ctrl+Shift+G', 'Cmd+Shift+G'],
  copy: ['Ctrl+C', 'Cmd+C'],
  paste: ['Ctrl+V', 'Cmd+V'],
  cut: ['Ctrl+X', 'Cmd+X'],
  toggleGrid: ['Ctrl+\'', 'Cmd+\''],
  toggleDarkMode: ['Ctrl+Shift+L', 'Cmd+Shift+L'],
};

// Canvas settings
export const canvasSettings = {
  minZoom: 0.1,
  maxZoom: 5,
  zoomStep: 0.1,
  gridSize: 20,
  gridColor: '#e0e0e0',
  backgroundColor: '#fefdfb',
  snapThreshold: 5,
};

// Export formats
export const exportFormats = [
  { id: 'png', name: 'PNG Image', extension: '.png' },
  { id: 'jpeg', name: 'JPEG Image', extension: '.jpg' },
  { id: 'svg', name: 'SVG Vector', extension: '.svg' },
  { id: 'pdf', name: 'PDF Document', extension: '.pdf' },
  { id: 'markdown', name: 'Markdown', extension: '.md' },
  { id: 'html', name: 'HTML', extension: '.html' },
];

// Import formats
export const importFormats = [
  { id: 'json', name: 'Whiteboard Project', extension: '.json' },
  { id: 'png', name: 'PNG Image', extension: '.png' },
  { id: 'jpeg', name: 'JPEG Image', extension: '.jpg' },
  { id: 'svg', name: 'SVG Vector', extension: '.svg' },
  { id: 'pdf', name: 'PDF Document', extension: '.pdf' },
  { id: 'markdown', name: 'Markdown', extension: '.md' },
  { id: 'txt', name: 'Text File', extension: '.txt' },
];
