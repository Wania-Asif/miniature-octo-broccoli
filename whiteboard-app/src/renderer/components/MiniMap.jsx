import React, { useEffect, useRef } from 'react';

const MiniMap = ({ canvas, zoom, darkMode }) => {
  const minimapRef = useRef(null);
  const minimapCanvasRef = useRef(null);

  useEffect(() => {
    if (minimapCanvasRef.current && canvas) {
      const minimapCanvas = minimapCanvasRef.current;
      const ctx = minimapCanvas.getContext('2d');
      const scale = 0.15;

      minimapCanvas.width = 200;
      minimapCanvas.height = 150;

      // Clear minimap
      ctx.fillStyle = darkMode ? '#1f2937' : '#f5f5f0';
      ctx.fillRect(0, 0, minimapCanvas.width, minimapCanvas.height);

      // Draw grid preview
      ctx.strokeStyle = darkMode ? '#374151' : '#e0e0e0';
      ctx.lineWidth = 0.5;
      for (let x = 0; x < minimapCanvas.width; x += 20) {
        ctx.beginPath();
        ctx.moveTo(x, 0);
        ctx.lineTo(x, minimapCanvas.height);
        ctx.stroke();
      }
      for (let y = 0; y < minimapCanvas.height; y += 20) {
        ctx.beginPath();
        ctx.moveTo(0, y);
        ctx.lineTo(minimapCanvas.width, y);
        ctx.stroke();
      }

      // Draw viewport indicator
      const viewportWidth = minimapCanvas.width / zoom;
      const viewportHeight = minimapCanvas.height / zoom;
      const viewportX = (minimapCanvas.width - viewportWidth) / 2;
      const viewportY = (minimapCanvas.height - viewportHeight) / 2;

      ctx.strokeStyle = darkMode ? '#60a5fa' : '#7a9a7a';
      ctx.lineWidth = 2;
      ctx.strokeRect(viewportX, viewportY, viewportWidth, viewportHeight);
    }
  }, [canvas, zoom, darkMode]);

  return (
    <div 
      ref={minimapRef}
      className={`absolute bottom-4 right-4 rounded-xl overflow-hidden shadow-glass ${
        darkMode ? 'bg-gray-800 border-gray-700' : 'bg-white/90 border-gray-200'
      } border z-30`}
    >
      <canvas ref={minimapCanvasRef} className="block" />
    </div>
  );
};

export default MiniMap;
