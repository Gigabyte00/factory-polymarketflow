import type { Metadata } from "next";
export { default } from "@/components/market-data-status";

export const metadata: Metadata = {
  title: "Market data updates paused",
  description: "PolymarketFlow's market data is temporarily unavailable. Previously published articles remain available.",
  robots: { index: false, follow: true },
};
