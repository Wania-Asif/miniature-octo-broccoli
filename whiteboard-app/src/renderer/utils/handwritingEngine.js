/**
 * Handwriting Engine - Converts typed text to realistic handwritten appearance
 */

import { handwritingStyles } from './constants';

/**
 * Adds subtle randomness to simulate natural handwriting variations
 */
export function addVariability(value, variability = 0.05) {
  const randomFactor = 1 + (Math.random() * variability * 2 - variability);
  return value * randomFactor;
}

/**
 * Applies a slight baseline drift to simulate natural writing
 */
export function applyBaselineDrift(baseY, index, driftAmount = 0.5) {
  const drift = Math.sin(index * 0.3) * driftAmount + (Math.random() - 0.5) * driftAmount;
  return baseY + drift;
}

/**
 * Converts a character to SVG path with handwriting style
 */
export function charToHandwrittenPath(char, style, size, x, y) {
  const styleConfig = handwritingStyles[style] || handwritingStyles.print;
  
  // Basic character positioning with variability
  const charWidth = addVariability(size * 0.6, styleConfig.variability);
  const charHeight = addVariability(size, styleConfig.variability);
  
  // Apply slant transformation
  const slantRad = (styleConfig.slant * Math.PI) / 180;
  const slantOffset = Math.tan(slantRad) * charHeight;
  
  return {
    x: x + slantOffset / 2,
    y: y,
    width: charWidth,
    height: charHeight,
    fontFamily: styleConfig.fontFamily,
    fontWeight: styleConfig.fontWeight,
    slant: styleConfig.slant,
  };
}

/**
 * Converts plain text to handwritten SVG elements
 */
export function textToHandwrittenSVG(text, options = {}) {
  const {
    style = 'print',
    fontSize = 24,
    color = '#2d2d2d',
    startX = 0,
    startY = 0,
    lineHeight = 1.5,
  } = options;
  
  const styleConfig = handwritingStyles[style] || handwritingStyles.print;
  const lines = text.split('\n');
  const svgElements = [];
  
  let currentY = startY;
  
  lines.forEach((line, lineIndex) => {
    let currentX = startX;
    const baselineY = currentY + fontSize * 0.8;
    
    // Split line into characters for individual styling
    const chars = line.split('');
    
    chars.forEach((char, charIndex) => {
      if (char === ' ') {
        currentX += fontSize * styleConfig.spacing * 0.3;
        return;
      }
      
      const charData = charToHandwrittenPath(char, style, fontSize, currentX, baselineY);
      const driftY = applyBaselineDrift(baselineY, charIndex, fontSize * styleConfig.baseline);
      
      // Create text element with handwriting font
      svgElements.push({
        type: 'text',
        content: char,
        x: charData.x,
        y: driftY,
        fontSize: fontSize,
        fontFamily: charData.fontFamily,
        fontWeight: charData.fontWeight,
        color: color,
        opacity: addVariability(0.95, styleConfig.variability * 0.5),
      });
      
      currentX += charData.width * styleConfig.spacing;
    });
    
    currentY += fontSize * lineHeight;
  });
  
  return svgElements;
}

/**
 * Generates a canvas-based handwritten rendering
 */
export function renderHandwrittenText(ctx, text, options = {}) {
  const {
    style = 'print',
    fontSize = 24,
    color = '#2d2d2d',
    x = 0,
    y = 0,
    lineHeight = 1.5,
    maxWidth = null,
  } = options;
  
  const styleConfig = handwritingStyles[style] || handwritingStyles.print;
  const lines = text.split('\n');
  
  ctx.font = `${styleConfig.fontWeight} ${fontSize}px "${styleConfig.fontFamily}"`;
  ctx.fillStyle = color;
  ctx.textBaseline = 'alphabetic';
  
  let currentY = y;
  
  lines.forEach((line) => {
    let currentX = x;
    const words = line.split(' ');
    let firstWord = true;
    
    words.forEach((word) => {
      if (!firstWord) {
        const spaceWidth = ctx.measureText(' ').width;
        currentX += spaceWidth;
      }
      firstWord = false;
      
      // Add slight position variability
      const variabilityY = (Math.random() - 0.5) * fontSize * styleConfig.baseline * 2;
      const variabilityOpacity = addVariability(1, styleConfig.variability * 0.3);
      
      ctx.globalAlpha = Math.min(1, Math.max(0.8, variabilityOpacity));
      ctx.fillText(word, currentX, currentY + variabilityY);
      
      const wordWidth = ctx.measureText(word).width;
      currentX += wordWidth;
    });
    
    currentY += fontSize * lineHeight;
    ctx.globalAlpha = 1;
  });
  
  return { width: ctx.measureText(Math.max(...lines.map(l => l))).width, height: currentY - y };
}

/**
 * Analyzes text structure for smart layout
 */
export function analyzeTextStructure(text) {
  const lines = text.split('\n');
  const structure = {
    title: null,
    headings: [],
    paragraphs: [],
    lists: [],
    codeBlocks: [],
  };
  
  let inList = false;
  let listItems = [];
  let inCodeBlock = false;
  let codeLines = [];
  
  lines.forEach((line, index) => {
    const trimmed = line.trim();
    
    // Detect code blocks
    if (trimmed.startsWith('```')) {
      if (inCodeBlock) {
        structure.codeBlocks.push({ lines: [...codeLines], startIndex: index - codeLines.length });
        codeLines = [];
        inCodeBlock = false;
      } else {
        inCodeBlock = true;
      }
      return;
    }
    
    if (inCodeBlock) {
      codeLines.push(line);
      return;
    }
    
    // Detect title (first non-empty line, short)
    if (!structure.title && trimmed.length > 0 && trimmed.length < 80 && index < 5) {
      structure.title = { text: trimmed, level: 1 };
      return;
    }
    
    // Detect headings
    if (trimmed.startsWith('#')) {
      const level = trimmed.match(/^#+/)[0].length;
      structure.headings.push({ text: trimmed.replace(/^#+\s*/, ''), level });
      return;
    }
    
    // Detect lists
    const listMatch = trimmed.match(/^[-*•]\s+(.*)/);
    if (listMatch) {
      if (!inList) {
        inList = true;
        listItems = [];
      }
      listItems.push(listMatch[1]);
      return;
    }
    
    if (inList && trimmed.length > 0) {
      structure.lists.push({ items: [...listItems] });
      listItems = [];
      inList = false;
    }
    
    // Regular paragraph
    if (trimmed.length > 0) {
      structure.paragraphs.push({ text: trimmed });
    }
  });
  
  // Handle remaining list
  if (listItems.length > 0) {
    structure.lists.push({ items: listItems });
  }
  
  return structure;
}

/**
 * Creates styled text object for fabric.js canvas
 */
export function createHandwrittenTextObject(text, options = {}) {
  const {
    style = 'print',
    fontSize = 24,
    color = '#2d2d2d',
    x = 0,
    y = 0,
  } = options;
  
  const styleConfig = handwritingStyles[style] || handwritingStyles.print;
  
  return {
    type: 'i-text',
    text: text,
    left: x,
    top: y,
    fontFamily: styleConfig.fontFamily,
    fontSize: fontSize,
    fill: color,
    fontWeight: styleConfig.fontWeight,
    charSpacing: styleConfig.spacing * 100,
    opacity: 0.95,
  };
}

export default {
  addVariability,
  applyBaselineDrift,
  charToHandwrittenPath,
  textToHandwrittenSVG,
  renderHandwrittenText,
  analyzeTextStructure,
  createHandwrittenTextObject,
};
