import { NextResponse } from "next/server";
import { generateBriefing } from "@/lib/generate-briefing";

const INGEST_API_KEY = process.env.INGEST_API_KEY || "";

export const maxDuration = 60;

/**
 * POST /api/insights
 * Generates the daily market briefing from ingested Polymarket data.
 *
 * History worth knowing (2026-09-05 rewrite). The previous version shipped three
 * defects that made every briefing it ever wrote wrong, and 92 of them were
 * archived rather than rewritten because no honest source for those days exists:
 *   1. It filtered movers on `Math.abs(one_day_price_change) > 2`, but that column
 *      is stored in PRICE UNITS (0.05 = 5 points), so the test demanded a 200-point
 *      move and every post said "No significant gainers today."
 *   2. It printed `top_holders.amount` — a SHARE count — with a dollar sign, so a
 *      20.3M-share position read as "$20279K".
 *   3. It repeated hardcoded corpus stats that drifted out of date.
 * It also had no duplicate guard, so when the events ingest died in June it minted
 * 61 byte-identical posts on 61 dated URLs. All four are addressed below.
 */
export async function POST(request: Request) {
  const authHeader = request.headers.get("authorization");
  if (authHeader !== `Bearer ${INGEST_API_KEY}`) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }
  return generateBriefing(new URL(request.url).searchParams.get("force") === "1");
}
