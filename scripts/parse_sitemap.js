const https = require('https');
const fs = require('fs');

function fetchUrl(url) {
  return new Promise((resolve) => {
    https.get(url, { headers: { 'User-Agent': 'Mozilla/5.0' } }, (res) => {
      let data = '';
      res.on('data', chunk => data += chunk);
      res.on('end', () => resolve(data));
    }).on('error', () => resolve(null));
  });
}

async function getProducts() {
  const xml = await fetchUrl('https://nlhealthcarepune.com/product-sitemap.xml');
  fs.writeFileSync('scripts/product-sitemap.xml', xml);
  const locs = [...xml.matchAll(/<loc>([^<]+)<\/loc>/g)].map(m => m[1]);
  console.log('Total products in sitemap:', locs.length);
  locs.forEach((loc, idx) => console.log(`${idx + 1}: ${loc}`));
}

getProducts();

