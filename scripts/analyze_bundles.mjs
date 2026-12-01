import fs from 'fs';
import path from 'path';

function analyzeBundle(filename) {
  const code = fs.readFileSync(filename, 'utf-8');
  console.log(`\n=== Analyzing ${filename} (${code.length} chars) ===`);

  // Search for API endpoints
  const apiMatches = code.match(/https?:\/\/[^\s"'\`]+|\/api\/[^\s"'\`]+/g) || [];
  const uniqueApis = [...new Set(apiMatches)];
  console.log('API / URLs found:', uniqueApis);

  // Search for routes
  const routeMatches = code.match(/path:\s*["'][^"']+["']/g) || [];
  console.log('Route definitions:', routeMatches);

  // Search for package names / libraries
  const libPatterns = [
    /vue/i, /pinia/i, /vuex/i, /axios/i, /tailwind/i, /sweetalert/i, /swal/i,
    /lucide/i, /fontawesome/i, /heroicons/i, /animate/i, /gsap/i, /framer/i
  ];
  for (const p of libPatterns) {
    const m = code.match(p);
    if (m) console.log(`Matched library keyword: ${p}`);
  }
}

analyzeBundle('deconstructed/build/assets/app-DRaByyR0.js');
analyzeBundle('deconstructed/build/assets/libs-OEeHAJR6.js');
analyzeBundle('deconstructed/build/assets/vendor-BWu4Jrbm.js');
