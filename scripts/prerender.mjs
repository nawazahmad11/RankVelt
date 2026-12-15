import puppeteerCore from "puppeteer-core";
import puppeteerFull from "puppeteer";
import chromium from "@sparticuz/chromium";
import http from "http";
import fs from "fs";
import path from "path";

// Routes sitemap se aate hain taake koi page prerender se reh na jaye.
// prebuild pehle sitemap generate karta hai, postbuild yeh script chalti hai.
function loadRoutesFromSitemap() {
  const candidates = [
    path.resolve("dist/sitemap.xml"),
    path.resolve("public/sitemap.xml"),
  ];
  for (const file of candidates) {
    if (!fs.existsSync(file)) continue;
    const xml = fs.readFileSync(file, "utf8");
    const routes = [...xml.matchAll(/<loc>([^<]+)<\/loc>/g)]
      .map((m) => new URL(m[1].trim()).pathname.replace(/\/$/, "") || "/")
      .filter((route, index, all) => all.indexOf(route) === index);
    if (routes.length) {
      console.log(`Prerender routes from ${file}: ${routes.length}`);
      return routes;
    }
  }
  throw new Error("sitemap.xml nahi mili, prerender routes load nahi hue");
}

const routes = loadRoutesFromSitemap();

const PORT = 5005;
const DIST = path.resolve("dist");

const MIME = {
  ".html": "text/html",
  ".js": "application/javascript",
  ".mjs": "application/javascript",
  ".css": "text/css",
  ".json": "application/json",
  ".svg": "image/svg+xml",
  ".png": "image/png",
  ".jpg": "image/jpeg",
  ".jpeg": "image/jpeg",
  ".webp": "image/webp",
  ".ico": "image/x-icon",
  ".woff": "font/woff",
  ".woff2": "font/woff2",
  ".txt": "text/plain",
  ".xml": "application/xml",
};

// Simple static server with SPA fallback:
// agar exact file mil jaye to wahi bhejo, warna hamesha index.html bhejo
const server = http.createServer((req, res) => {
  let urlPath = req.url.split("?")[0];
  let filePath = path.join(DIST, urlPath);

  fs.stat(filePath, (err, stats) => {
    if (!err && stats.isFile()) {
      return sendFile(filePath, res);
    }

    if (!err && stats.isDirectory()) {
      const indexInFolder = path.join(filePath, "index.html");
      if (fs.existsSync(indexInFolder)) {
        return sendFile(indexInFolder, res);
      }
    }

    return sendFile(path.join(DIST, "index.html"), res);
  });
});

function sendFile(filePath, res) {
  const ext = path.extname(filePath);
  const contentType = MIME[ext] || "application/octet-stream";

  fs.readFile(filePath, (err, data) => {
    if (err) {
      res.writeHead(404);
      res.end("Not found");
      return;
    }
    res.writeHead(200, { "Content-Type": contentType });
    res.end(data);
  });
}

// Vercel pe apna khud ka VERCEL environment variable set karta hai.
// Mac pe ye exist nahi karta, is liye wahan normal puppeteer chalega.
async function launchBrowser() {
  const isVercel = Boolean(process.env.VERCEL);

  if (isVercel) {
    console.log("Vercel environment detected — using @sparticuz/chromium");

    return puppeteerCore.launch({
      args: chromium.args,
      executablePath: await chromium.executablePath(),
      headless: chromium.headless,
    });
  }

  console.log("Local environment detected — using full puppeteer");

  return puppeteerFull.launch({
    args: ["--no-sandbox", "--disable-setuid-sandbox"],
  });
}

server.listen(PORT, async () => {
  console.log(`Local server running on http://localhost:${PORT}`);

  const browser = await launchBrowser();

  const CONCURRENCY = 4;
  let cursor = 0;
  async function worker() {
   while (cursor < routes.length) {
    const route = routes[cursor++];
    const page = await browser.newPage();
    const url = `http://localhost:${PORT}${route}`;

    console.log(`Rendering: ${route}`);

    try {
      await page.goto(url, { waitUntil: "domcontentloaded", timeout: 30000 });
      await new Promise((resolve) => setTimeout(resolve, 1200));

      const html = await page.content();
      const outDir = route === "/" ? DIST : path.join(DIST, route);

      fs.mkdirSync(outDir, { recursive: true });
      fs.writeFileSync(path.join(outDir, "index.html"), html);

      console.log(`Saved: ${route}`);
    } catch (err) {
      console.error(`Failed: ${route}`, err.message);
    }

    await page.close();
   }
  }
  await Promise.all(Array.from({ length: CONCURRENCY }, () => worker()));

  // 404 page: NotFound route render karke dist/404.html likho
  try {
    const page = await browser.newPage();
    await page.goto(`http://localhost:${PORT}/this-page-does-not-exist-404`, { waitUntil: "domcontentloaded", timeout: 30000 });
    await new Promise((resolve) => setTimeout(resolve, 1200));
    fs.writeFileSync(path.join(DIST, "404.html"), await page.content());
    await page.close();
    console.log("Saved: 404.html");
  } catch (err) { console.error("404 page failed", err.message); }

  await browser.close();
  server.close();
  console.log("Prerendering complete.");
  process.exit(0);
});