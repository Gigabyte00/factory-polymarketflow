# Reversible pause of the stored prediction-market feed

The 15-minute Vercel events ingest is removed from the production schedule by
this change. The existing authenticated endpoint and manual event ingest return
a safe no-op. The independent n8n price-history workflow is not changed in this
repo. It does not drive the browser price chart, which reads the external CLOB
directly.

Stored-market URLs temporarily redirect to a noindex status page. The homepage
and navigation no longer show cached odds. The article archive and RSS retain
previously published briefings; the apparent date snapshots under /daily are
paused because they query current tables rather than persisted snapshots.
Only redirected URLs are excluded from sitemaps. Perps tools, billing webhooks,
account settings and newsletter routes remain unchanged. Pricing remains visible
and the signed-in dashboard, watchlist, and price-alert settings remain accessible
with pause notices. New checkout for the unavailable market product is blocked;
no subscription is changed or canceled.

The briefing cron remains scheduled but exits explicitly without writing while
paused, including force requests. Market-specific alerts and social alerts
also skip before evaluating frozen odds. Existing rules and delivery settings
are not modified. Nothing deletes historical markets, price data, or posts.

## Isolated smoke test

From two terminals run the fixture and the Next server. Use these synthetic local
settings only; do not inherit a production .env file or load Vercel variables.

```sh
node scripts/market-data-pause-rest-fixture.mjs
```

```sh
NEXT_PUBLIC_SUPABASE_URL=http://127.0.0.1:45491 \
SUPABASE_SERVICE_ROLE_KEY=synthetic-fixture-only \
NEXT_PUBLIC_SUPABASE_ANON_KEY=synthetic-fixture-only \
CRON_SECRET=synthetic-cron-fixture INGEST_API_KEY=synthetic-ingest-fixture \
NEXT_PUBLIC_APP_URL=http://127.0.0.1:45492 NEXT_TELEMETRY_DISABLED=1 \
WATCHPACK_POLLING=1000 npm run dev -- --webpack --hostname 127.0.0.1 --port 45492
```

```sh
NO_PROXY=127.0.0.1 NODE_USE_ENV_PROXY=0 node scripts/verify-market-data-pause.mjs
```

The fixture refuses writes. The HTTP suite verifies affected redirects and
the public status, archive, feed, sitemap, and authorized job skips. The valid
production checkout path is not exercised, and no Stripe/Resend requests are made.

## Production read-back if approved

Confirm the event cron is absent and the briefing cron still present; verify the
homepage, a direct old market URL, blog index and old article, RSS, and Perps
landing. Read the production sync log after at least two prior 15-minute slots,
checking that event ingestion no longer occurs and briefing reports a safe
skip. Recheck function activity and ISR write units independently; associated
charges may persist from unaffected routes.

## Rollback

Revert the pause commit and deploy the resulting commit to production. Restore
the event schedule and normal UI together. Confirm a fresh completed events run
and its timestamps before treating public odds as live. Do not rely on a Vercel
instant rollback to reconfigure cron jobs; validate the active schedule.
