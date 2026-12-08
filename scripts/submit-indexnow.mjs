#!/usr/bin/env node
/**
 * Post-deploy IndexNow submission script for Bing / Yandex / Seznam / Naver.
 * Reads URLs from sitemap-0.xml (remote or local dist/) and notifies api.indexnow.org.
 */
import fs from 'node:fs/promises';
import path from 'node:path';

const SITE_URL = (process.env.SITE_URL || 'https://ginger-yu.github.io').replace(/\/$/, '');
const INDEXNOW_KEY = (process.env.INDEXNOW_KEY || '10a40f76ed68058319a5878ea9917a68').trim();
const DRY_RUN = process.argv.includes('--dry-run');

const host = new URL(SITE_URL).host;
const keyLocation = `${SITE_URL}/${INDEXNOW_KEY}.txt`;
const sitemapUrl = `${SITE_URL}/sitemap-0.xml`;

const sleep = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

function extractLocUrls(xml) {
  const urls = [];
  const regex = /<loc>([^<]+)<\/loc>/g;
  let match;
  while ((match = regex.exec(xml)) !== null) {
    const url = match[1].trim();
    if (url.startsWith(SITE_URL)) {
      urls.push(url);
    }
  }
  return [...new Set(urls)];
}

async function waitForKeyFile(retries = 4, delayMs = 8000) {
  for (let i = 1; i <= retries; i++) {
    try {
      const res = await fetch(keyLocation, { cache: 'no-store' });
      if (res.ok) {
        const text = (await res.text()).trim();
        if (text === INDEXNOW_KEY) {
          console.log(`[IndexNow] Key file verified at ${keyLocation}`);
          return true;
        }
      }
      console.log(`[IndexNow] Attempt ${i}/${retries}: key file not ready (HTTP ${res.status}), waiting...`);
    } catch (err) {
      console.log(`[IndexNow] Attempt ${i}/${retries}: fetch failed (${err.message}), waiting...`);
    }
    if (i < retries) await sleep(delayMs);
  }
  return false;
}

async function loadSitemapXml() {
  if (!DRY_RUN) {
    try {
      const res = await fetch(sitemapUrl, { cache: 'no-store' });
      if (res.ok) {
        console.log(`[IndexNow] Loaded remote sitemap: ${sitemapUrl}`);
        return await res.text();
      }
      console.log(`[IndexNow] Remote sitemap returned HTTP ${res.status}, falling back to local dist/sitemap-0.xml`);
    } catch (err) {
      console.log(`[IndexNow] Remote sitemap fetch failed (${err.message}), falling back to local dist/sitemap-0.xml`);
    }
  }
  const localPath = path.resolve(process.cwd(), 'dist/sitemap-0.xml');
  console.log(`[IndexNow] Reading local sitemap: ${localPath}`);
  return await fs.readFile(localPath, 'utf-8');
}

async function main() {
  const xml = await loadSitemapXml();
  const urlList = extractLocUrls(xml);

  if (urlList.length === 0) {
    console.error('[IndexNow] No URLs found in sitemap. Skipping submission.');
    process.exit(0);
  }

  const payload = {
    host,
    key: INDEXNOW_KEY,
    keyLocation,
    urlList,
  };

  console.log(`[IndexNow] Prepared ${urlList.length} URL(s) for host ${host}:`);
  urlList.forEach((u) => console.log(`  - ${u}`));

  if (DRY_RUN) {
    console.log('[IndexNow] Dry run complete. Payload:', JSON.stringify(payload, null, 2));
    return;
  }

  // Brief wait for GitHub Pages CDN propagation before IndexNow crawls the key file
  const keyReady = await waitForKeyFile();
  if (!keyReady) {
    console.warn('[IndexNow] Key file was not yet visible over CDN; submitting anyway (IndexNow may retry).');
  }

  const response = await fetch('https://api.indexnow.org/indexnow', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json; charset=utf-8' },
    body: JSON.stringify(payload),
  });

  const body = await response.text();
  if (response.status === 200 || response.status === 202) {
    console.log(`[IndexNow] Submitted successfully! HTTP ${response.status}`);
  } else {
    console.error(`[IndexNow] Unexpected response: HTTP ${response.status} — ${body}`);
    process.exit(1);
  }
}

main().catch((err) => {
  console.error('[IndexNow] Fatal error:', err);
  process.exit(1);
});
