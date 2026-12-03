import * as cheerio from "cheerio";

function parseArgs(argv) {
  let url = process.env.SEO_AUDIT_URL || "http://localhost:3000";
  let expectProdCanonical = process.env.EXPECT_PROD_CANONICAL === "true";

  for (let i = 0; i < argv.length; i += 1) {
    const arg = argv[i];
    if (arg === "--url" && argv[i + 1]) {
      url = argv[i + 1];
      i += 1;
    } else if (arg.startsWith("--url=")) {
      url = arg.slice("--url=".length);
    } else if (arg === "--prod") {
      expectProdCanonical = true;
    }
  }

  return {
    baseUrl: url.replace(/\/+$/, ""),
    expectProdCanonical,
  };
}

async function fetchWithTimeout(targetUrl, timeoutMs = 8000) {
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), timeoutMs);
  try {
    return await fetch(targetUrl, { signal: controller.signal });
  } finally {
    clearTimeout(timer);
  }
}

async function main() {
  const { baseUrl, expectProdCanonical } = parseArgs(process.argv.slice(2));
  const results = [];

  const record = (status, check, detail) => {
    results.push({ status, check, detail });
  };

  console.log(`\nRunning SEO audit against: ${baseUrl}\n`);

  let homeRes;
  let html = "";
  try {
    homeRes = await fetchWithTimeout(`${baseUrl}/`);
    html = await homeRes.text();
  } catch (err) {
    console.error(`FAIL [fetch-home]: Could not reach ${baseUrl}/ (${err.message})`);
    process.exit(1);
  }

  const contentType = homeRes.headers.get("content-type") || "";
  if (homeRes.status === 200 && contentType.includes("text/html")) {
    record("PASS", "homepage-http", `HTTP ${homeRes.status}, ${contentType}`);
  } else {
    record("FAIL", "homepage-http", `HTTP ${homeRes.status}, ${contentType}`);
  }

  const xRobotsTag = homeRes.headers.get("x-robots-tag") || "";
  if (/noindex/i.test(xRobotsTag)) {
    record("FAIL", "x-robots-tag", `Unexpected X-Robots-Tag: ${xRobotsTag}`);
  } else {
    record("PASS", "x-robots-tag", "No noindex X-Robots-Tag header");
  }

  const $ = cheerio.load(html);

  const title = $("title").first().text().trim();
  const description =
    $('meta[name="description"]').attr("content")?.trim() || "";
  const canonical = $('link[rel="canonical"]').attr("href")?.trim() || "";
  const robotsMeta = $('meta[name="robots"]').attr("content")?.trim() || "";

  if (title.length >= 20 && title.length <= 80) {
    record("PASS", "title", `${title.length} chars: "${title}"`);
  } else {
    record("FAIL", "title", `Invalid or missing title (${title.length} chars)`);
  }

  if (description.length >= 80 && description.length <= 180) {
    record("PASS", "meta-description", `${description.length} chars`);
  } else {
    record(
      "WARN",
      "meta-description",
      `Length ${description.length} chars (recommended ~140-160)`
    );
  }

  if (!canonical) {
    record("FAIL", "canonical", "Missing <link rel='canonical'>");
  } else if (/example\.com/i.test(canonical)) {
    record("FAIL", "canonical", `Placeholder canonical detected: ${canonical}`);
  } else if (/localhost|127\.0\.0\.1/i.test(canonical)) {
    record(
      expectProdCanonical ? "FAIL" : "WARN",
      "canonical",
      `Local canonical (${canonical}). Set NEXT_PUBLIC_SITE_URL for production.`
    );
  } else {
    record("PASS", "canonical", canonical);
  }

  if (/noindex/i.test(robotsMeta)) {
    record("FAIL", "meta-robots", `Unexpected noindex in meta robots: ${robotsMeta}`);
  } else {
    record("PASS", "meta-robots", robotsMeta || "Indexable");
  }

  // H1 & heading diagnostics
  const h1Count = $("h1").length;
  const h1Text = $("h1").first().text().replace(/\s+/g, " ").trim();
  if (h1Count === 1 && h1Text.length > 10) {
    record("PASS", "h1", `1 H1 found: "${h1Text}"`);
  } else {
    record("FAIL", "h1", `Expected 1 meaningful H1, found ${h1Count}`);
  }

  // Duplicate IDs
  const seenIds = new Set();
  const duplicateIds = [];
  $("[id]").each((_, el) => {
    const id = $(el).attr("id");
    if (!id) return;
    if (seenIds.has(id)) duplicateIds.push(id);
    seenIds.add(id);
  });
  if (duplicateIds.length === 0) {
    record("PASS", "duplicate-ids", "No duplicate element IDs");
  } else {
    record("FAIL", "duplicate-ids", `Duplicate IDs: ${duplicateIds.join(", ")}`);
  }

  // Images alt check
  const missingAlt = [];
  $("img").each((_, el) => {
    const alt = $(el).attr("alt");
    if (alt === undefined) {
      missingAlt.push($(el).attr("src") || "unknown");
    }
  });
  if (missingAlt.length === 0) {
    record("PASS", "image-alt", "All <img> elements have alt attributes");
  } else {
    record("FAIL", "image-alt", `Missing alt on: ${missingAlt.join(", ")}`);
  }

  // Initial visible body text check (excluding scripts/styles)
  const bodyClone = $("body").clone();
  bodyClone.find("script, style, noscript").remove();
  const visibleWords = bodyClone
    .text()
    .replace(/\s+/g, " ")
    .trim()
    .split(" ")
    .filter(Boolean).length;
  if (visibleWords >= 250) {
    record("PASS", "initial-html-content", `${visibleWords} visible words in initial HTML`);
  } else {
    record("WARN", "initial-html-content", `Only ${visibleWords} visible words in initial HTML`);
  }

  // JSON-LD check
  const jsonLdScripts = $('script[type="application/ld+json"]');
  if (jsonLdScripts.length === 0) {
    record("FAIL", "json-ld", "No JSON-LD scripts found");
  } else {
    let jsonLdOk = true;
    const types = [];
    jsonLdScripts.each((_, el) => {
      try {
        const parsed = JSON.parse($(el).text());
        if (Array.isArray(parsed["@graph"])) {
          for (const node of parsed["@graph"]) {
            if (node["@type"]) types.push(node["@type"]);
          }
        } else if (parsed["@type"]) {
          types.push(parsed["@type"]);
        }
      } catch (err) {
        jsonLdOk = false;
        record("FAIL", "json-ld", `Malformed JSON-LD: ${err.message}`);
      }
    });
    if (jsonLdOk) {
      record("PASS", "json-ld", `Parsed ${jsonLdScripts.length} script(s): ${types.join(", ")}`);
    }
  }

  // robots.txt & sitemap.xml + verify EVERY sitemap URL & internal link returns 200
  let sitemapXml = "";
  for (const endpoint of ["/robots.txt", "/sitemap.xml"]) {
    try {
      const res = await fetchWithTimeout(`${baseUrl}${endpoint}`);
      const body = await res.text();
      if (endpoint === "/sitemap.xml") sitemapXml = body;
      if (res.status === 200 && body.trim().length > 0) {
        record("PASS", endpoint, `HTTP 200 (${body.length} bytes)`);
      } else {
        record("FAIL", endpoint, `HTTP ${res.status}`);
      }
    } catch (err) {
      record("FAIL", endpoint, `Fetch error: ${err.message}`);
    }
  }

  // Verify every URL in sitemap.xml (all 286 pages: HTTP 200, title, description, canonical, H1, indexability, JSON-LD)
  const sitemapLocs = [...sitemapXml.matchAll(/<loc>(.*?)<\/loc>/g)].map(
    (m) => m[1]
  );
  const checkedPaths = new Map();
  if (sitemapLocs.length === 0) {
    record("FAIL", "sitemap-urls", "No <loc> URLs found in sitemap.xml");
  } else {
    const brokenSitemapUrls = [];
    const pageSeoErrors = [];
    const batchSize = 25;
    for (let i = 0; i < sitemapLocs.length; i += batchSize) {
      const batch = sitemapLocs.slice(i, i + batchSize);
      await Promise.all(
        batch.map(async (locUrl) => {
          try {
            const pathOnly = locUrl.startsWith("http")
              ? new URL(locUrl).pathname
              : locUrl;
            const res = await fetchWithTimeout(`${baseUrl}${pathOnly}`, 10000);
            checkedPaths.set(pathOnly, res.status);
            if (res.status !== 200) {
              brokenSitemapUrls.push(`${pathOnly} (${res.status})`);
              return;
            }
            const pageHtml = await res.text();
            const $p = cheerio.load(pageHtml);
            const pTitle = $p("title").first().text().trim();
            const pDesc = $p('meta[name="description"]').attr("content")?.trim() || "";
            const pCanon = $p('link[rel="canonical"]').attr("href")?.trim() || "";
            const pRobots = $p('meta[name="robots"]').attr("content")?.trim() || "";
            const pH1 = $p("h1").length;
            if (!pTitle || !pDesc || !pCanon || pH1 !== 1 || /noindex/i.test(pRobots)) {
              pageSeoErrors.push(
                `${pathOnly} (title:${Boolean(pTitle)}, desc:${Boolean(pDesc)}, canon:${Boolean(pCanon)}, h1:${pH1})`
              );
            }
            $p('script[type="application/ld+json"]').each((_, el) => {
              try {
                JSON.parse($p(el).text());
              } catch {
                pageSeoErrors.push(`${pathOnly} (invalid JSON-LD)`);
              }
            });
          } catch (err) {
            brokenSitemapUrls.push(`${locUrl} (${err.message})`);
          }
        })
      );
    }
    if (brokenSitemapUrls.length === 0) {
      record(
        "PASS",
        "sitemap-crawl-all",
        `All ${sitemapLocs.length} sitemap URLs returned HTTP 200 (0 broken)`
      );
    } else {
      record(
        "FAIL",
        "sitemap-crawl-all",
        `Broken sitemap URLs (${brokenSitemapUrls.length}): ${brokenSitemapUrls
          .slice(0, 5)
          .join(", ")}`
      );
    }
    if (pageSeoErrors.length === 0) {
      record(
        "PASS",
        "all-pages-seo-tags",
        `All ${sitemapLocs.length} pages have valid title, description, canonical, 1 H1, indexable robots & valid JSON-LD`
      );
    } else {
      record(
        "FAIL",
        "all-pages-seo-tags",
        `SEO tag errors (${pageSeoErrors.length}): ${pageSeoErrors.slice(0, 5).join("; ")}`
      );
    }
  }

  // Secondary public routes + internal link crawl check
  const internalPaths = new Set();
  for (const route of ["/", "/locations", "/blog", "/contact"]) {
    try {
      const res = await fetchWithTimeout(`${baseUrl}${route}`);
      const routeHtml = await res.text();
      const $route = cheerio.load(routeHtml);
      const routeH1Count = $route("h1").length;
      if (res.status === 200 && routeH1Count === 1) {
        record("PASS", `route:${route}`, `HTTP 200, 1 H1`);
      } else {
        record(
          "FAIL",
          `route:${route}`,
          `HTTP ${res.status}, H1 count ${routeH1Count}`
        );
      }
      $route("a[href^='/']").each((_, el) => {
        const href = $route(el).attr("href");
        if (!href) return;
        const cleanPath = href.split("#")[0] || "/";
        internalPaths.add(cleanPath);
      });
    } catch (err) {
      record("FAIL", `route:${route}`, `Fetch error: ${err.message}`);
    }
  }

  const brokenInternalLinks = [];
  const internalList = [...internalPaths];
  const uncachedPaths = internalList.filter((p) => !checkedPaths.has(p));
  for (let i = 0; i < uncachedPaths.length; i += 25) {
    const batch = uncachedPaths.slice(i, i + 25);
    await Promise.all(
      batch.map(async (path) => {
        try {
          const res = await fetchWithTimeout(`${baseUrl}${path}`, 10000);
          checkedPaths.set(path, res.status);
          if (res.status !== 200) {
            brokenInternalLinks.push(`${path} (${res.status})`);
          }
        } catch (err) {
          brokenInternalLinks.push(`${path} (${err.message})`);
        }
      })
    );
  }
  for (const path of internalList) {
    const st = checkedPaths.get(path);
    if (st && st !== 200 && !brokenInternalLinks.some((b) => b.startsWith(path))) {
      brokenInternalLinks.push(`${path} (${st})`);
    }
  }
  if (brokenInternalLinks.length === 0) {
    record(
      "PASS",
      "internal-links",
      `All ${internalList.length} unique internal links returned HTTP 200`
    );
  } else {
    record(
      "FAIL",
      "internal-links",
      `Broken internal links: ${brokenInternalLinks.slice(0, 5).join(", ")}`
    );
  }

  // Referenced OG image asset check
  const ogImage = $('meta[property="og:image"]').attr("content");
  if (ogImage) {
    try {
      const resolvedOg = ogImage.startsWith("http")
        ? new URL(ogImage).pathname
        : ogImage;
      const ogRes = await fetchWithTimeout(`${baseUrl}${resolvedOg}`);
      if (ogRes.status === 200) {
        record("PASS", "og-image", `HTTP 200 at ${resolvedOg}`);
      } else {
        record("FAIL", "og-image", `HTTP ${ogRes.status} at ${resolvedOg}`);
      }
    } catch (err) {
      record("FAIL", "og-image", `Fetch error: ${err.message}`);
    }
  } else {
    record("WARN", "og-image", "Missing og:image meta tag");
  }

  // Print report
  let failCount = 0;
  let warnCount = 0;
  for (const r of results) {
    if (r.status === "FAIL") failCount += 1;
    if (r.status === "WARN") warnCount += 1;
    console.log(`[${r.status}] ${r.check}: ${r.detail}`);
  }

  console.log(
    `\nSummary: ${results.length - failCount - warnCount} passed, ${warnCount} warnings, ${failCount} failed.\n`
  );

  if (failCount > 0) {
    process.exit(1);
  }
}

main();
