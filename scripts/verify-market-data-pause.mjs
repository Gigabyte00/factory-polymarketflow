import assert from "node:assert/strict";
import { readFileSync } from "node:fs";

// Run against an isolated Next fixture server, never against production.
const base = "http://127.0.0.1:45492";
const cronToken = "synthetic-cron-fixture";
const ingestToken = "synthetic-ingest-fixture";
const cron = JSON.parse(readFileSync(new URL("../vercel.json", import.meta.url))).crons;
assert.equal(cron.some((x) => x.path === "/api/cron/events"), false);
assert.equal(cron.some((x) => x.path === "/api/cron/briefing"), true);

const page = (path, opts) =>
  fetch(base + path, { redirect: "manual", signal: AbortSignal.timeout(45000), ...opts });

for (const url of ["/market/test", "/markets?q=test", "/odds/fed-rate-cut", "/daily/2026-11-30"]) {
  const r = await page(url);
  assert.equal(r.status, 307, url);
  assert.equal(new URL(r.headers.get("location"), base).pathname, "/market-data-status", url);
  assert.match(r.headers.get("cache-control"), /no-store/, url);
}

for (const path of ["/", "/market-data-status"]) {
  const r = await page(path);
  assert.equal(r.status, 200, path);
  const html = await r.text();
  assert.match(html, /Market data updates are paused/);
  assert.match(html, /Browse the article archive/);
  assert.doesNotMatch(html, /Updated Every|Explore Markets/);
}

const signedOutDashboard = await page("/dashboard");
assert.equal(signedOutDashboard.status, 307);
assert.equal(new URL(signedOutDashboard.headers.get("location"), base).pathname, "/auth");
const session = { access_token: "synthetic-token", refresh_token: "synthetic-refresh", expires_at: Math.floor(Date.now()/1000)+1800 };
const authHeaders = { cookie: "sb-127-auth-token=base64-" + Buffer.from(JSON.stringify(session)).toString("base64url") };
const account = await page("/dashboard", { headers: authHeaders });
assert.equal(account.status, 200);
assert.match(await account.text(), /Your saved lists, alert settings, and account are still available/);
const watchlist = await page("/watchlist", { headers: authHeaders });
assert.equal(watchlist.status, 200);
const watchlistHtml = await watchlist.text();
assert.match(watchlistHtml, /Archived market title fixture/);
assert.doesNotMatch(watchlistHtml, /24h vol|total vol/);
const alerts = await page("/alerts", { headers: authHeaders });
assert.equal(alerts.status, 200);
assert.match(await alerts.text(), /Saved rules are unchanged/);
const checkout = await page("/api/stripe/checkout", { method: "POST", headers: authHeaders });
assert.equal(checkout.status, 503);

const pricing = await page("/pricing");
assert.equal(pricing.status, 200);
assert.match(await pricing.text(), /New paid plans are unavailable/);

const archive = await page("/blog");
assert.equal(archive.status, 200);
assert.match(await archive.text(), /Historical briefing fixture/);
const article = await page("/blog/archive-fixture");
assert.equal(article.status, 200);
assert.match(await article.text(), /Verified archived content/);
const feed = await page("/feed.xml");
assert.equal(feed.status, 200);
assert.match(await feed.text(), /Historical briefing fixture/);
const sitemap = await page("/sitemap-core.xml");
assert.equal(sitemap.status, 200);
const core = await sitemap.text();
assert.ok(!core.includes(`<loc>${base}/markets</loc>`));
assert.ok(!core.includes(`<loc>${base}/odds/`));
assert.ok(core.includes(`<loc>${base}/perps/markets</loc>`));
assert.match(core, /\/blog\/polymarket-perps-tutorial/);

async function verifySkip(path, options) {
  const result = await page(path, options);
  assert.equal(result.status, 200, path);
  const body = await result.json();
  assert.equal(body.status, "skipped", path);
  assert.equal(body.reason, "market data updates paused", path);
}
const cronHeaders = { authorization: "Bearer " + cronToken };
const ingestHeaders = { authorization: "Bearer " + ingestToken, "content-type": "application/json" };
assert.equal((await page("/api/cron/events")).status, 401);
await verifySkip("/api/cron/events", { headers: cronHeaders });
await verifySkip("/api/cron/briefing?force=1", { headers: cronHeaders });
await verifySkip("/api/ingest", { method: "POST", headers: ingestHeaders, body: JSON.stringify({ tasks: ["events"] }) });
for (const path of ["/api/twitter", "/api/alerts/check"]) {
  await verifySkip(path, { method: "POST", headers: ingestHeaders, body: "{}" });
}
console.log("Passed pause redirects, home/status, article archive, RSS, sitemap, and authenticated data-job guards.");
