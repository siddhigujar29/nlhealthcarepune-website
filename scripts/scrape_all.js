const https = require('https');
const fs = require('fs');
const path = require('path');

function decodeHtmlEntities(str) {
  if (!str) return '';
  return str
    .replace(/&#8211;/g, '–')
    .replace(/&#8212;/g, '—')
    .replace(/&#8216;/g, '‘')
    .replace(/&#8217;/g, '’')
    .replace(/&#8220;/g, '“')
    .replace(/&#8221;/g, '”')
    .replace(/&#038;/g, '&')
    .replace(/&amp;/g, '&')
    .replace(/&lt;/g, '<')
    .replace(/&gt;/g, '>')
    .replace(/&quot;/g, '"')
    .replace(/&#039;/g, "'")
    .replace(/&nbsp;/g, ' ')
    .trim();
}

function fetchUrl(url) {
  return new Promise((resolve) => {
    https.get(url, { headers: { 'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64)' } }, (res) => {
      if (res.statusCode >= 300 && res.statusCode < 400 && res.headers.location) {
        return resolve(fetchUrl(res.headers.location));
      }
      let data = '';
      res.on('data', chunk => data += chunk);
      res.on('end', () => resolve({ status: res.statusCode, data }));
    }).on('error', (err) => resolve({ status: 500, error: err }));
  });
}

function parseProductHtml(slug, html) {
  // Title
  const titleMatch = html.match(/<h1[^>]*class="[^"]*product_title[^"]*"[^>]*>([\s\S]*?)<\/h1>/i);
  const title = titleMatch ? decodeHtmlEntities(titleMatch[1].replace(/<[^>]+>/g, '')) : '';

  // Price
  const priceMatch = html.match(/<p[^>]*class="[^"]*price[^"]*"[^>]*>([\s\S]*?)<\/p>/i);
  let price = priceMatch ? decodeHtmlEntities(priceMatch[1].replace(/<[^>]+>/g, '')) : '';

  // Short Description / Features
  const descMatch = html.match(/<div[^>]*class="[^"]*woocommerce-product-details__short-description[^"]*"[^>]*>([\s\S]*?)<\/div>/i);
  const shortDescHtml = descMatch ? descMatch[1].trim() : '';

  let rawLines = [];
  if (shortDescHtml) {
    const pMatches = [...shortDescHtml.matchAll(/<p[^>]*>([\s\S]*?)<\/p>/gi)];
    if (pMatches.length > 0) {
      for (const p of pMatches) {
        const lines = p[1].split(/<br\s*\/?>/i);
        for (const line of lines) {
          const clean = decodeHtmlEntities(line.replace(/<[^>]+>/g, ''));
          if (clean) rawLines.push(clean);
        }
      }
    }
    const liMatches = [...shortDescHtml.matchAll(/<li[^>]*>([\s\S]*?)<\/li>/gi)];
    if (liMatches.length > 0) {
      for (const li of liMatches) {
        const clean = decodeHtmlEntities(li[1].replace(/<[^>]+>/g, ''));
        if (clean) rawLines.push(clean);
      }
    }
    if (rawLines.length === 0) {
      const clean = decodeHtmlEntities(shortDescHtml.replace(/<[^>]+>/g, ''));
      if (clean) rawLines.push(clean);
    }
  }

  // Separate features vs price lines
  let features = [];
  let rentPrice = '';
  let salePrice = '';

  for (const line of rawLines) {
    if (/rent\s*price/i.test(line)) {
      rentPrice = line;
    } else if (/sale\s*price/i.test(line) || /mrp/i.test(line) || /^price:/i.test(line)) {
      salePrice = line;
    } else {
      features.push(line);
    }
  }

  // If price tag had price
  if (price && !rentPrice && !salePrice) {
    if (/rent/i.test(price)) rentPrice = price;
    else salePrice = price;
  }

  // Primary display price (matching reference image e.g. "Rent Price: Rs 600")
  const displayPrice = rentPrice || salePrice || price || '';

  // Categories
  const catSectionMatch = html.match(/<span[^>]*class="[^"]*posted_in[^"]*"[^>]*>([\s\S]*?)<\/span>/i);
  const categories = [];
  if (catSectionMatch) {
    const catMatches = [...catSectionMatch[1].matchAll(/<a[^>]*>([\s\S]*?)<\/a>/gi)];
    for (const m of catMatches) {
      categories.push(decodeHtmlEntities(m[1].replace(/<[^>]+>/g, '')));
    }
  }

  // Tags
  const tagSectionMatch = html.match(/<span[^>]*class="[^"]*tagged_as[^"]*"[^>]*>([\s\S]*?)<\/span>/i);
  const tags = [];
  if (tagSectionMatch) {
    const tagMatches = [...tagSectionMatch[1].matchAll(/<a[^>]*>([\s\S]*?)<\/a>/gi)];
    for (const m of tagMatches) {
      tags.push(decodeHtmlEntities(m[1].replace(/<[^>]+>/g, '')));
    }
  }

  // Featured Image
  const ogImgMatch = html.match(/<meta[^>]*property="og:image"[^>]*content="([^"]+)"/i);
  const image = ogImgMatch ? ogImgMatch[1] : '';

  // Related products
  const relatedSectionMatch = html.match(/<section[^>]*class="[^"]*related products[^"]*"[^>]*>([\s\S]*?)<\/section>/i);
  const relatedProducts = [];
  if (relatedSectionMatch) {
    const relMatches = [...relatedSectionMatch[1].matchAll(/<li[^>]*class="[^"]*product[^"]*"[^>]*>([\s\S]*?)<\/li>/gi)];
    for (const r of relMatches) {
      const rHtml = r[1];
      const rTitleMatch = rHtml.match(/<h2[^>]*class="[^"]*woocommerce-loop-product__title[^"]*"[^>]*>([\s\S]*?)<\/h2>/i);
      const rLinkMatch = rHtml.match(/<a[^>]*href="https:\/\/nlhealthcarepune\.com\/product\/([^"\/]+)\/?"/i);
      const rImgMatch = rHtml.match(/<img[^>]*src="([^"]+)"/i);
      if (rLinkMatch) {
        relatedProducts.push({
          slug: rLinkMatch[1],
          title: rTitleMatch ? decodeHtmlEntities(rTitleMatch[1].replace(/<[^>]+>/g, '')) : '',
          image: rImgMatch ? rImgMatch[1] : ''
        });
      }
    }
  }

  return {
    slug,
    title,
    displayPrice,
    rentPrice,
    salePrice,
    features,
    categories,
    tags,
    image,
    relatedProducts
  };
}

async function scrapeAll() {
  const sitemapXml = fs.readFileSync('scripts/product-sitemap.xml', 'utf8');
  const locs = [...sitemapXml.matchAll(/<loc>([^<]+)<\/loc>/g)].map(m => m[1]);
  
  // Filter out /shop/
  const productUrls = locs.filter(u => u.includes('/product/'));
  console.log(`Starting scrape of ${productUrls.length} products...`);

  const results = {};
  const concurrency = 6;
  
  for (let i = 0; i < productUrls.length; i += concurrency) {
    const batch = productUrls.slice(i, i + concurrency);
    const promises = batch.map(async (url) => {
      const slugMatch = url.match(/\/product\/([^"\/]+)\/?/);
      if (!slugMatch) return;
      const slug = slugMatch[1];
      try {
        const { status, data } = await fetchUrl(url);
        if (status === 200 && data) {
          const parsed = parseProductHtml(slug, data);
          results[slug] = parsed;
          console.log(`[${Object.keys(results).length}/${productUrls.length}] Scraped: ${slug} -> ${parsed.title}`);
        } else {
          console.warn(`Failed ${slug} with status ${status}`);
        }
      } catch (e) {
        console.error(`Error scraping ${slug}:`, e.message);
      }
    });

    await Promise.all(promises);
    // tiny delay between batches
    await new Promise(r => setTimeout(r, 200));
  }

  console.log(`Successfully scraped ${Object.keys(results).length} products.`);
  fs.writeFileSync('scripts/scraped_products.json', JSON.stringify(results, null, 2));
}

scrapeAll().catch(console.error);

