import Link from "next/link";

export default function MarketDataStatus() {
  return (
    <section className="p-6 md:p-10 max-w-3xl mx-auto space-y-4">
      <h1 className="text-3xl font-bold">Market data updates are paused</h1>
      <p>Live Polymarket odds, market tools, and new automated briefings are temporarily unavailable. Previously published articles remain available.</p>
      <Link className="text-primary underline" href="/blog">Browse the article archive</Link>
    </section>
  );
}
