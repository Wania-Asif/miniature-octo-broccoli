# AI-Powered Handwritten Whiteboard Desktop Application

A beautiful, production-quality desktop whiteboard application that transforms typed or pasted notes into realistic handwritten notes. Built with Electron, React, and Fabric.js.

![Whiteboard](https://img.shields.io/badge/version-1.0.0-green.svg)
![License](https://img.shields.io/badge/license-MIT-blue.svg)
![Platform](https://img.shields.io/badge/platform-Windows%20%7C%20macOS%20%7C%20Linux-lightgrey.svg)

## ✨ Features

### 🎨 Beautiful UI/UX
- Soft floral-inspired color palette (Sage Green, Lavender, Soft Blue, Cream, Blush Pink, Mint, Peach)
- Glassmorphism effects with soft shadows
- Rounded corners and smooth transitions
- Dark mode support
- Responsive design

### 📝 Infinite Whiteboard
- Unlimited scrolling in all directions
- Zoom in/out (10% - 500%)
- Pan with hand tool or spacebar
- Toggleable grid with snap-to-grid
- Mini-map for navigation
- Multiple pages/workspaces

### ✍️ Handwriting Engine
- Automatic conversion of typed text to realistic handwriting
- 8 handwriting styles: Print, Semi-Cursive, Cursive, Marker, Fountain Pen, Pencil, Brush Pen, Chalk
- Natural variability and baseline drift for authentic appearance
- Smart text structure detection (titles, headings, lists, paragraphs)

### 🎯 Rich Text Features
- Bold, italic, underline, highlight
- Multiple colors and handwriting styles
- Different text sizes
- Bullet lists and numbered lists
- Checklists and sticky notes
- Mathematical equations support
- Emoji support

### 🖼️ Images & Drawing
- Drag and drop images
- Copy/paste images
- Resize, crop, rotate images
- Handwritten annotations on images
- Drawing tools: Pencil, Pen, Marker, Highlighter, Eraser
- Shapes, lines, arrows, curves
- Color picker and stroke width adjustment

### ⚡ Productivity Features
- Undo/Redo (50 levels)
- Search and find
- Keyboard shortcuts
- Multi-selection
- Copy, paste, duplicate
- Group/ungroup objects
- Auto-save
- Version history

### 📤 Export Options
- PNG, JPEG images
- SVG vector format
- PDF documents
- Markdown
- HTML

### 📥 Import Options
- JSON project files
- Images (PNG, JPEG, SVG)
- PDF documents
- Markdown and text files

## 🚀 Quick Start

### Prerequisites
- Node.js 18+ installed
- npm or pnpm package manager

### Installation

1. **Extract the ZIP archive** to your desired location

2. **Navigate to the project folder:**
   ```bash
   cd whiteboard-app
   ```

3. **Install dependencies:**
   ```bash
   npm install
   # or
   pnpm install
   ```

4. **Start the development server:**
   ```bash
   npm start
   ```

### Building for Production

#### Build for all platforms:
```bash
npm run build
```

#### Build for specific platforms:

**Windows:**
```bash
npm run build:win
```

**macOS:**
```bash
npm run build:mac
```

**Linux:**
```bash
npm run build:linux
```

The built applications will be available in the `dist/` folder.

## 📁 Project Structure

```
whiteboard-app/
├── src/
│   ├── main/           # Electron main process
│   │   ├── main.js     # Main entry point
│   │   └── preload.js  # Preload script
│   └── renderer/       # React renderer process
│       ├── components/ # React components
│       │   ├── Whiteboard.jsx
│       │   ├── Toolbar.jsx
│       │   ├── Sidebar.jsx
│       │   ├── MiniMap.jsx
│       │   └── SettingsPanel.jsx
│       ├── utils/      # Utility functions
│       │   ├── constants.js
│       │   └── handwritingEngine.js
│       ├── styles/     # CSS styles
│       │   └── index.css
│       └── main.jsx    # React entry point
├── public/             # Static assets
├── package.json        # Dependencies and scripts
├── vite.config.js      # Vite configuration
├── tailwind.config.js  # Tailwind CSS config
└── README.md           # This file
```

## ⌨️ Keyboard Shortcuts

| Action | Windows/Linux | macOS |
|--------|--------------|-------|
| Select Tool | V | V |
| Pen Tool | P | P |
| Marker Tool | M | M |
| Highlighter | H | H |
| Eraser | E | E |
| Pan | Space | Space |
| Undo | Ctrl+Z | Cmd+Z |
| Redo | Ctrl+Y / Ctrl+Shift+Z | Cmd+Shift+Z |
| Save | Ctrl+S | Cmd+S |
| Open | Ctrl+O | Cmd+O |
| Export | Ctrl+E | Cmd+E |
| Zoom In | Ctrl+= | Cmd+= |
| Zoom Out | Ctrl+- | Cmd+- |
| Reset Zoom | Ctrl+0 | Cmd+0 |
| Delete | Delete/Backspace | Delete |
| Duplicate | Ctrl+D | Cmd+D |
| Copy | Ctrl+C | Cmd+C |
| Paste | Ctrl+V | Cmd+V |
| Toggle Grid | Ctrl+' | Cmd+' |
| Toggle Dark Mode | Ctrl+Shift+L | Cmd+Shift+L |

## 🎨 Customization

### Color Palette
The application uses a custom floral-inspired color palette defined in `tailwind.config.js`:
- Sage Green
- Lavender
- Soft Blue
- Cream
- Blush Pink
- Mint
- Peach

### Handwriting Styles
Configure handwriting styles in `src/renderer/utils/constants.js`:
- Font family
- Font weight
- Slant angle
- Variability factor
- Character spacing
- Baseline drift

## 🔧 Configuration

### Environment Variables
Create a `.env` file in the root directory:
```
NODE_ENV=development
```

### Electron Builder Configuration
Modify `package.json` under the `build` section to customize:
- App ID and name
- Icon paths
- Output formats
- Platform-specific settings

## 🐛 Troubleshooting

### Common Issues

**Application won't start:**
- Ensure all dependencies are installed: `npm install`
- Check Node.js version (requires 18+)

**Build fails:**
- Clear node_modules: `rm -rf node_modules && npm install`
- Rebuild native modules: `npm rebuild`

**Canvas not rendering:**
- Check browser console for errors
- Ensure fabric.js is properly loaded

## 📝 License

MIT License - See LICENSE file for details

## 🤝 Contributing

Contributions are welcome! Please feel free to submit a Pull Request.

## 📧 Support

For issues and feature requests, please open an issue on the repository.

---

Built with ❤️ using Electron, React, and Fabric.js
