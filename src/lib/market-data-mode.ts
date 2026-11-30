// Restore the paused mode and matching vercel.json cron entry together.
export const marketEventsPaused: boolean = true;

const DATA_VIEWS = [
  "/accuracy", "/alerts-feed", "/biggest-polymarket-bets", "/calendar",
  "/compare", "/daily", "/flow", "/leaderboard", "/market",
  "/markets", "/movers", "/odds", "/predictions", "/screener", "/trader",
  "/whales", "/whale-tracker",
];

export function isMarketDataView(pathname: string): boolean {
  return DATA_VIEWS.some((route) => pathname === route || pathname.startsWith(route + "/"));
}
