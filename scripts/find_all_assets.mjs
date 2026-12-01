import fs from 'fs';

const code = fs.readFileSync('deconstructed/build/assets/app-DRaByyR0.js', 'utf8');
const images = [...new Set(code.match(/\/background\/[a-zA-Z0-9_\-\.\s\(\)]+/g) || [])];
console.log('Background images found:', images);

const otherImages = [...new Set(code.match(/\/(images|icons)\/[a-zA-Z0-9_\-\.\s\(\)]+/g) || [])];
console.log('Other images found:', otherImages);
