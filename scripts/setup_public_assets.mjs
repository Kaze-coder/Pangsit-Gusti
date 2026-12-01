import fs from 'fs';
import path from 'path';

function copyDir(src, dest) {
  fs.mkdirSync(dest, { recursive: true });
  const entries = fs.readdirSync(src, { withFileTypes: true });
  for (const entry of entries) {
    const srcPath = path.join(src, entry.name);
    const destPath = path.join(dest, entry.name);
    if (entry.isDirectory()) {
      copyDir(srcPath, destPath);
    } else {
      fs.copyFileSync(srcPath, destPath);
      console.log(`Copied ${srcPath} -> ${destPath}`);
    }
  }
}

// Ensure public directories exist
fs.mkdirSync('public', { recursive: true });

copyDir('deconstructed/background', 'public/background');
copyDir('deconstructed/images', 'public/images');
copyDir('deconstructed/icons', 'public/icons');
fs.copyFileSync('deconstructed/manifest.json', 'public/manifest.json');
if (fs.existsSync('deconstructed/Gacoan.apk')) {
  fs.copyFileSync('deconstructed/Gacoan.apk', 'public/Gacoan.apk');
}

// Copy branches.json to src/data/branches.json
fs.mkdirSync('src/data', { recursive: true });
fs.copyFileSync('deconstructed/branches.json', 'src/data/branches.json');

console.log('Public assets setup complete!');
