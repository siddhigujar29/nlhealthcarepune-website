const fs = require('fs');
const path = require('path');

const scraped = require(path.join(__dirname, 'scraped_products.json'));

// dummy slugs to filter out
const dummySlugs = new Set([
  'money-plant', 'flare-skirts', 'custom-motorcycle', 'womens-fashion', 'summer-collection',
  'rattle-snake-tail', 'green-soil-lotus', 'aluminum-plant', 'stylish-heels-formal',
  'dumbbell', 'piorro-quisquam', 'boncellensis-secullant', 'baby-trolley',
  'mini-san-pedro-cactus', 'cleistocactus', 'ball-cactus', 'accessories',
  'latex-rubber-lingerie', 'mini-astrophytum', 'star-cactus', 'patek-eleven'
]);

// get all local images
function getFiles(dir, files = []) {
  const items = fs.readdirSync(dir, { withFileTypes: true });
  for (const item of items) {
    const full = path.join(dir, item.name);
    if (item.isDirectory()) {
      getFiles(full, files);
    } else if (/\.(jpg|jpeg|png|webp)$/i.test(item.name)) {
      files.push({
        name: item.name.toLowerCase(),
        relPath: full.replace(/\\/g, '/').replace(/^.*public\//, '/')
      });
    }
  }
  return files;
}

const localImages = getFiles('public/assests/products');

function resolveImage(slug, remoteUrl) {
  if (!remoteUrl) return '/assests/products/air-bed/AIR-BED-BUBBLE-TYPE-300x300.jpg';
  const imgFilename = path.basename(remoteUrl).toLowerCase();
  
  // 1. exact filename match
  let match = localImages.find(f => f.name === imgFilename);
  if (match) return match.relPath;

  // 2. without dimensions e.g. -300x300
  const cleanImg = imgFilename.replace(/-\d+x\d+/, '');
  match = localImages.find(f => f.name.replace(/-\d+x\d+/, '') === cleanImg);
  if (match) return match.relPath;

  // 3. clean slug matching
  const slugClean = slug.replace(/[^a-z0-9]/gi, '').toLowerCase();
  match = localImages.find(f => f.name.replace(/[^a-z0-9]/gi, '').toLowerCase().includes(slugClean));
  if (match) return match.relPath;

  // Fallback to remote URL
  return remoteUrl;
}

const productMap = {};

for (const slug in scraped) {
  if (dummySlugs.has(slug)) continue;

  const raw = scraped[slug];
  const localImg = resolveImage(slug, raw.image);

  // Filter related products: remove dummy products, resolve local images
  const related = (raw.relatedProducts || [])
    .filter(r => !dummySlugs.has(r.slug))
    .slice(0, 4)
    .map(r => ({
      slug: r.slug,
      title: r.title,
      image: resolveImage(r.slug, r.image)
    }));

  productMap[slug] = {
    slug,
    title: raw.title,
    displayPrice: raw.displayPrice,
    rentPrice: raw.rentPrice,
    salePrice: raw.salePrice,
    features: raw.features,
    categories: raw.categories,
    tags: raw.tags,
    image: localImg,
    remoteImage: raw.image,
    relatedProducts: related
  };
}

const outTs = `// Auto-generated Product Details Data Scraped directly from nlhealthcarepune.com
// Contains exact live features, categories, tags, rent/sale prices, and related products.

export interface RelatedProductItem {
  slug: string;
  title: string;
  image: string;
}

export interface ProductDetail {
  slug: string;
  title: string;
  displayPrice: string;
  rentPrice?: string;
  salePrice?: string;
  features: string[];
  categories: string[];
  tags: string[];
  image: string;
  remoteImage?: string;
  relatedProducts: RelatedProductItem[];
}

export const productDetailsMap: Record<string, ProductDetail> = ${JSON.stringify(productMap, null, 2)};

export const slugAliases: Record<string, string> = {
  "c-pap-machine": "cpap-machine",
  "icu-bed-hight-adjustable": "icu-bed-height-adjustable",
  "food-table-full-s": "food-table-full-s-s",
  "monitors-1": "multipara-monitor",
  "oxygen-concentrater1": "boost-oxygen",
  "oxygen-cylinder-mediums-3-ft": "oxygen-cylinder-medium-3-ft",
  "oxygenga": "enhance-monitoring",
  "puls-oxymeter-cms-6000": "pulse-oxymeter-cms-6000",
  "puls-oxymeter-finger": "pulse-oxymeter-finger",
  "cpm": "cpm-machine",
  "elbow-crutches-imp-300x300-jpg": "elbow-crutches-imp",
  "wheel-chair-commode": "wheel-chair-commode-609",
  "wheel-chair-alluminium-1100s-1": "wheel-chair-alluminium-1100",
  "wheel-chair-sleeping-alluminium-1": "wheel-chair-sleeping-alluminium",
  "shower-stool-with-backrest-e1754976792375": "shower-stool-with-backrest",
  "toilet-safety-raillings-1": "toilet-safety-railling"
};

export function getProductBySlug(slug: string): ProductDetail | undefined {
  if (!slug) return undefined;
  const normalized = slug.trim().toLowerCase().replace(/[–—]/g, '-').replace(/[^a-z0-9]+/g, '-').replace(/^-+|-+$/g, '');
  if (productDetailsMap[normalized]) {
    return productDetailsMap[normalized];
  }
  if (slugAliases[normalized] && productDetailsMap[slugAliases[normalized]]) {
    return productDetailsMap[slugAliases[normalized]];
  }
  // Try finding by key
  const keys = Object.keys(productDetailsMap);
  const foundKey = keys.find(k => k === normalized || normalized.includes(k) || k.includes(normalized));
  return foundKey ? productDetailsMap[foundKey] : undefined;
}

export function getAllProductSlugs(): string[] {
  const directKeys = Object.keys(productDetailsMap);
  const aliasKeys = Object.keys(slugAliases);
  return Array.from(new Set([...directKeys, ...aliasKeys]));
}
`;

fs.writeFileSync('app/store/productDetailsData.ts', outTs, 'utf8');
console.log(`Generated app/store/productDetailsData.ts with ${Object.keys(productMap).length} medical products!`);
