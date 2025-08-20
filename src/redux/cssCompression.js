// utils/cssCompression.js
export const compressCSS = (css) => {
  if (!css || typeof css !== 'string') return '';
  
  return css
    // Remove comments
    .replace(/\/\*[\s\S]*?\*\//g, '')
    // Remove unnecessary whitespace
    .replace(/\s+/g, ' ')
    // Remove spaces around special characters
    .replace(/\s*([{}:;,>+~])\s*/g, '$1')
    // Remove trailing semicolons before closing braces
    .replace(/;}/g, '}')
    // Remove leading/trailing whitespace
    .trim();
};

export const decompressCSS = (css) => {
  if (!css || typeof css !== 'string') return '';
  
  return css
    // Add newlines after closing braces
    .replace(/}/g, '}\n')
    // Add newlines after semicolons (but not before closing braces)
    .replace(/;(?!})/g, ';\n  ')
    // Add newlines after opening braces
    .replace(/{/g, ' {\n  ')
    // Fix indentation
    .replace(/\n\s*\n/g, '\n')
    .trim();
};

// Check payload size
export const getPayloadSize = (payload) => {
  return new Blob([JSON.stringify(payload)]).size;
};

// Maximum payload size (5MB - keeping buffer for headers)
export const MAX_PAYLOAD_SIZE = 4 * 1024 * 1024; // 4MB
