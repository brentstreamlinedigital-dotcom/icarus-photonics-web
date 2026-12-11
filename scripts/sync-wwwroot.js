/**
 * Icarus Photonics — Sync Frontend to Umbraco wwwroot
 * 
 * Copies production SPA assets directly into /Users/brent/IcarusPhotonics/wwwroot
 * so Umbraco 18 can host both the Backoffice and the React SPA on http://localhost:19116.
 */

const fs = require('fs');
const path = require('path');

const SOURCE_DIR = path.resolve(__dirname, '../icarus-photonics-web-dpfx.bolt.host');
const TARGET_DIR = '/Users/brent/IcarusPhotonics/wwwroot';

function copyRecursive(src, dest) {
  if (!fs.existsSync(src)) return;
  const stat = fs.statSync(src);
  if (stat.isDirectory()) {
    if (!fs.existsSync(dest)) {
      fs.mkdirSync(dest, { recursive: true });
    }
    const entries = fs.readdirSync(src);
    for (const entry of entries) {
      if (entry.startsWith('.') || entry.endsWith('.bak')) continue;
      copyRecursive(path.join(src, entry), path.join(dest, entry));
    }
  } else {
    fs.copyFileSync(src, dest);
  }
}

console.log(`[Sync] Copying frontend build from ${SOURCE_DIR} to ${TARGET_DIR}...`);

try {
  // Copy index.html
  fs.copyFileSync(path.join(SOURCE_DIR, 'index.html'), path.join(TARGET_DIR, 'index.html'));
  console.log(' - Copied index.html');

  // Copy favicon
  if (fs.existsSync(path.join(SOURCE_DIR, 'favicon.svg'))) {
    fs.copyFileSync(path.join(SOURCE_DIR, 'favicon.svg'), path.join(TARGET_DIR, 'favicon.svg'));
    console.log(' - Copied favicon.svg');
  }

  // Copy robots.txt and sitemap.xml
  for (const seoFile of ['robots.txt', 'sitemap.xml']) {
    if (fs.existsSync(path.join(SOURCE_DIR, seoFile))) {
      fs.copyFileSync(path.join(SOURCE_DIR, seoFile), path.join(TARGET_DIR, seoFile));
      console.log(` - Copied ${seoFile}`);
    }
  }

  // Copy assets
  copyRecursive(path.join(SOURCE_DIR, 'assets'), path.join(TARGET_DIR, 'assets'));
  console.log(' - Copied assets/ directory (JS, CSS, WebGL shaders & textures)');

  console.log('[Sync] Complete! ASP.NET Core can now serve the SPA from wwwroot with SPA fallback routing.');
} catch (err) {
  console.error('[Sync] Error syncing to wwwroot:', err);
  process.exit(1);
}
