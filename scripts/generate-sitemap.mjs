import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const rootDir = path.resolve(__dirname, '..');

const topicsDir = path.join(rootDir, 'src', 'data', 'topics');
const categoriesPath = path.join(rootDir, 'src', 'data', 'categories.json');
const surahsPath = path.join(rootDir, 'src', 'data', 'quran', 'surahs.json');
const duasPath = path.join(rootDir, 'src', 'data', 'duas.json');
const sitemapPath = path.join(rootDir, 'public', 'sitemap.xml');

const topics = fs
  .readdirSync(topicsDir)
  .filter((f) => f.endsWith('.json') && !f.endsWith('index.json'))
  .map((f) => JSON.parse(fs.readFileSync(path.join(topicsDir, f), 'utf8')));

const categories = JSON.parse(fs.readFileSync(categoriesPath, 'utf8'));
const surahs = JSON.parse(fs.readFileSync(surahsPath, 'utf8'));
const duas = JSON.parse(fs.readFileSync(duasPath, 'utf8'));

const base = 'https://aafaq.vercel.app';

let xml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
`;

function addUrl(loc, priority = '0.8', changefreq = 'weekly') {
  xml += `  <url>
    <loc>${loc}</loc>
    <changefreq>${changefreq}</changefreq>
    <priority>${priority}</priority>
  </url>
`;
}

// Core primary pages
addUrl(`${base}/`, '1.0', 'daily');
addUrl(`${base}/#/quran`, '0.9', 'weekly');
addUrl(`${base}/#/topics`, '0.9', 'weekly');
addUrl(`${base}/#/duas`, '0.9', 'weekly');
addUrl(`${base}/#/search`, '0.8', 'weekly');
addUrl(`${base}/#/explore`, '0.8', 'weekly');
addUrl(`${base}/#/paths`, '0.8', 'weekly');
addUrl(`${base}/#/methodology`, '0.7', 'monthly');
addUrl(`${base}/#/about`, '0.7', 'monthly');

// Scientific categories
for (const cat of categories) {
  addUrl(`${base}/#/category/${cat.id}`, '0.8', 'weekly');
}

// 28 Scientific Topics
for (const topic of topics) {
  addUrl(`${base}/#/topics/${topic.slug}`, '0.8', 'monthly');
}

// All 114 Surahs
for (const surah of surahs) {
  addUrl(`${base}/#/quran/${surah.number}`, '0.8', 'monthly');
}

// All Authentic Islamic Duas
for (const dua of duas) {
  addUrl(`${base}/#/duas/${dua.slug}`, '0.8', 'monthly');
}

xml += `</urlset>
`;

fs.writeFileSync(sitemapPath, xml, 'utf8');
console.log(`Generated sitemap.xml at ${sitemapPath} with ${9 + categories.length + topics.length + surahs.length + duas.length} URLs.`);
