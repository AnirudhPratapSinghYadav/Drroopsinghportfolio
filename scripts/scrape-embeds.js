/**
 * Scrapes primary post images from LinkedIn embed URLs and saves them locally.
 * Requires: npm install puppeteer
 * Run: npm run scrape-posts
 */

const puppeteer = require("puppeteer");
const fs = require("fs");
const path = require("path");
const https = require("https");
const http = require("http");

const EMBED_URLS = [
  "https://www.linkedin.com/embed/feed/update/urn:li:share:7392416009216950273",
  "https://www.linkedin.com/embed/feed/update/urn:li:share:7389015365172961280",
  "https://www.linkedin.com/embed/feed/update/urn:li:share:7400219681191751680",
  "https://www.linkedin.com/embed/feed/update/urn:li:share:7399060355345375232",
  "https://www.linkedin.com/embed/feed/update/urn:li:share:7396232310263767040",
  "https://www.linkedin.com/embed/feed/update/urn:li:share:7392416009216950273",
  "https://www.linkedin.com/embed/feed/update/urn:li:share:7389936642054205440",
];

const OUTPUT_DIR = path.join(__dirname, "..", "public", "photos");

function ensureDir(dir) {
  if (!fs.existsSync(dir)) {
    fs.mkdirSync(dir, { recursive: true });
    console.log(`Created directory: ${dir}`);
  }
}

function downloadImage(url) {
  return new Promise((resolve, reject) => {
    const protocol = url.startsWith("https") ? https : http;
    const req = protocol.get(url, { headers: { "User-Agent": "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36" } }, (res) => {
      if (res.statusCode === 301 || res.statusCode === 302) {
        return downloadImage(res.headers.location).then(resolve).catch(reject);
      }
      if (res.statusCode !== 200) {
        reject(new Error(`HTTP ${res.statusCode}`));
        return;
      }
      const chunks = [];
      res.on("data", (chunk) => chunks.push(chunk));
      res.on("end", () => resolve(Buffer.concat(chunks)));
      res.on("error", reject);
    });
    req.on("error", reject);
    req.setTimeout(15000, () => {
      req.destroy();
      reject(new Error("Download timeout"));
    });
  });
}

async function extractPrimaryImageSrc(page) {
  return page.evaluate(() => {
    const article = document.querySelector("article") || document.querySelector('[role="article"]') || document.body;
    const imgs = Array.from(article.querySelectorAll("img"));
    for (const img of imgs) {
      const w = img.naturalWidth || img.width || 0;
      const h = img.naturalHeight || img.height || 0;
      if (w >= 200 && h >= 200) return img.src;
    }
    return null;
  });
}

async function scrapeUrl(browser, url, index) {
  const filename = `post-${index}.jpg`;
  const filepath = path.join(OUTPUT_DIR, filename);

  let page;
  try {
    page = await browser.newPage();
    await page.setViewport({ width: 1280, height: 800 });
    await page.goto(url, {
      waitUntil: "networkidle2",
      timeout: 30000,
    });

    await page.waitForSelector("img", { timeout: 10000 }).catch(() => null);

    const imgSrc = await extractPrimaryImageSrc(page);
    if (!imgSrc) {
      throw new Error("No primary post image found");
    }

    const buffer = await downloadImage(imgSrc);
    fs.writeFileSync(filepath, buffer);
    console.log(`[${index}] Saved: ${filename}`);
  } catch (err) {
    console.error(`[${index}] Failed for ${url}:`, err.message);
  } finally {
    if (page) await page.close();
  }
}

async function main() {
  ensureDir(OUTPUT_DIR);

  let browser;
  try {
    browser = await puppeteer.launch({
      headless: true,
      args: ["--no-sandbox", "--disable-setuid-sandbox"],
    });

    for (let i = 0; i < EMBED_URLS.length; i++) {
      await scrapeUrl(browser, EMBED_URLS[i], i + 1);
    }
  } finally {
    if (browser) await browser.close();
  }

  console.log("Done.");
}

main().catch((err) => {
  console.error("Fatal error:", err);
  process.exit(1);
});
