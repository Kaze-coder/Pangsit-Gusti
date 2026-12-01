import fs from 'fs';
import path from 'path';

const files = [
  'https://antiribet.miegacoan.id/',
  'https://antiribet.miegacoan.id/manifest.json',
  'https://antiribet.miegacoan.id/images/logo.png',
  'https://antiribet.miegacoan.id/icons/icon-192x192.png',
  'https://antiribet.miegacoan.id/build/assets/app-I5VjlfKm.css',
  'https://antiribet.miegacoan.id/build/assets/app-Dd8joec7.css',
  'https://antiribet.miegacoan.id/build/assets/app-DRaByyR0.js',
  'https://antiribet.miegacoan.id/build/assets/vendor-BWu4Jrbm.js',
  'https://antiribet.miegacoan.id/build/assets/libs-OEeHAJR6.js',
  'https://antiribet.miegacoan.id/build/assets/rolldown-runtime-ciTZEWaI.js',
  'https://antiribet.miegacoan.id/background/gobaksodor.png',
  'https://antiribet.miegacoan.id/background/Landing%20Page%20Web%20Me%20Gacoan_4%201.webp',
  'https://antiribet.miegacoan.id/background/asset%20(2).png',
  'https://antiribet.miegacoan.id/background/sosial%20(4).png',
  'https://antiribet.miegacoan.id/background/asset%20(1).png',
  'https://antiribet.miegacoan.id/background/sosial%20(1).png',
  'https://antiribet.miegacoan.id/background/asset%20(4).png',
  'https://antiribet.miegacoan.id/background/udangrambutan.png',
  'https://antiribet.miegacoan.id/background/sosial%20(3).png',
  'https://antiribet.miegacoan.id/background/asset%20(3).png',
  'https://antiribet.miegacoan.id/background/antiribet.png',
  'https://antiribet.miegacoan.id/background/Landing%20Page%20Web%20Me%20Gacoan_1%201.webp',
  'https://antiribet.miegacoan.id/background/gacoan.png',
  'https://antiribet.miegacoan.id/background/Landing%20Page%20Web%20Me%20Gacoan_3%201.webp',
  'https://antiribet.miegacoan.id/background/Logo-.png',
  'https://antiribet.miegacoan.id/background/hazelnutchoco.png',
  'https://antiribet.miegacoan.id/background/hompimpa.png',
  'https://antiribet.miegacoan.id/background/asset%20(5).png',
  'https://antiribet.miegacoan.id/background/logo.png'
];

async function run() {
  for (const url of files) {
    try {
      const u = new URL(url);
      let p = decodeURIComponent(u.pathname);
      if (p === '/' || p === '') p = '/index.html';
      const outPath = path.join('deconstructed', p.replace(/^\//, ''));
      fs.mkdirSync(path.dirname(outPath), { recursive: true });

      const res = await fetch(url);
      if (!res.ok) {
        console.error(`Failed ${url}: ${res.status}`);
        continue;
      }
      const buffer = Buffer.from(await res.arrayBuffer());
      fs.writeFileSync(outPath, buffer);
      console.log(`Saved: ${outPath} (${buffer.length} bytes)`);
    } catch (err) {
      console.error(`Error downloading ${url}:`, err.message);
    }
  }
}

run();
