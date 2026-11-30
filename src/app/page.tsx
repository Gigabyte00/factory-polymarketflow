import { marketEventsPaused } from "@/lib/market-data-mode";
import {
  Activity,
  ArrowRight,
  BarChart3,
  Bell,
  Brain,
  Shield,
  TrendingUp,
  Users,
  Zap,
} from "lucide-react";
import Link from "next/link";
import type { Metadata } from "next";
import { ActivityFeed } from "@/components/feed/activity-feed";
import { SentimentGauge } from "@/components/feed/sentiment-gauge";
import MarketDataStatus from "@/components/market-data-status";
import { getHeroMarkets } from "@/components/layout/live-ticker";
import { isPerpsLive } from "@/lib/flags";

export const metadata: Metadata = marketEventsPaused ? {
  title: "PolymarketFlow — Market data updates paused",
  description: "Market data updates are paused. Browse previously published PolymarketFlow articles.",
} : {
  title: { absolute: "PolymarketFlow — Live Polymarket Analytics, Whale Tracker & Perps Data" },
  description:
    "Free real-time Polymarket intelligence: live market odds, whale tracking, movers, a full Perps screener and calculator, plus daily briefings and guides.",
  alternates: { canonical: "/" },
};

function ActivityFeedWrapper() {
  return (
    <div className="grid lg:grid-cols-3 gap-6">
      <div className="lg:col-span-2"><ActivityFeed /></div>
      <div><SentimentGauge /></div>
    </div>
  );
}

export default async function HomePage() {
  if (marketEventsPaused) return <MarketDataStatus />;
  const [heroMarkets, perpsLive] = await Promise.all([getHeroMarkets(), isPerpsLive()]);
  const todayStr = new Date().toISOString().slice(0, 10);

  return (
    <div className="grid-bg">
      {/* Hero Section */}
      <section className="relative py-16 sm:py-20 px-4 overflow-hidden">
        {/* Background glow effect */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] rounded-full bg-primary/5 blur-[120px] pointer-events-none" />

        <div className="max-w-5xl mx-auto text-center relative">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-primary/30 bg-primary/10 text-primary text-sm font-medium mb-6">
            <Activity className="h-4 w-4" aria-hidden="true" />
            Real-time prediction market intelligence
          </div>

          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight mb-6">
            <span className="text-foreground">Track Smart Money on</span>
            <br />
            <span className="text-primary glow-green">Polymarket</span>
          </h1>

          <p className="text-lg text-muted-foreground max-w-2xl mx-auto mb-8 leading-relaxed">
            Whale tracking, price alerts, market screener, and AI-powered analysis for prediction market traders. See what smart money is doing before prices move.
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-12">
            <Link
              href="/alerts-feed"
              className="flex items-center gap-2 px-6 py-3 rounded-lg bg-primary text-primary-foreground font-semibold hover:bg-primary/90 transition-colors"
            >
              See Whale Alerts
              <ArrowRight className="h-4 w-4" />
            </Link>
            <Link
              href="/markets"
              className="flex items-center gap-2 px-6 py-3 rounded-lg border border-border text-foreground font-semibold hover:bg-accent transition-colors"
            >
              Explore Markets
            </Link>
          </div>

          {/* Product mockup — live market data */}
          <div className="max-w-4xl mx-auto terminal-card p-4 sm:p-6 border-primary/20 relative">
            <div className="absolute -top-3 left-4 px-2 py-0.5 rounded bg-primary text-primary-foreground text-[10px] font-bold">LIVE DATA</div>
            <div className="grid grid-cols-3 sm:grid-cols-5 gap-3 text-center">
              {(heroMarkets.length > 0 ? heroMarkets : [
                { label: "Loading...", price: "—", change: "" },
                { label: "Loading...", price: "—", change: "" },
                { label: "Loading...", price: "—", change: "" },
                { label: "Loading...", price: "—", change: "" },
                { label: "Loading...", price: "—", change: "" },
              ]).map((m, i) => (
                <div key={i} className="p-2 rounded-lg bg-muted/30">
                  <p className="text-[10px] text-muted-foreground truncate">{m.label}</p>
                  <p className="text-lg font-mono font-bold text-foreground">{m.price}</p>
                  <p className={`text-[10px] font-mono ${m.change.startsWith("+") ? "text-profit" : "text-loss"}`}>{m.change}</p>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Social proof + live stats */}
        <div className="max-w-4xl mx-auto mt-12 grid grid-cols-2 sm:grid-cols-4 gap-4">
          <StatCard label="Markets Tracked" value="14,700+" />
          <StatCard label="Price Data Points" value="265K+" />
          <StatCard label="Whale Wallets" value="2,600+" />
          <StatCard label="Updated Every" value="5 min" />
        </div>
      </section>

      {/* Live Activity Feed */}
      <section className="py-8 px-4 border-t border-border">
        <div className="max-w-6xl mx-auto">
          <ActivityFeedWrapper />
        </div>
      </section>

      {/* Features Grid */}
      <section className="py-16 px-4 border-t border-border bg-card/30">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-2xl font-bold text-center mb-3">
            Everything you need to trade smarter
          </h2>
          <p className="text-muted-foreground text-center max-w-xl mx-auto mb-12 text-sm">
            Professional-grade tools for prediction market traders, from whale tracking to AI-powered analysis.
          </p>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            <FeatureCard
              icon={TrendingUp}
              title="Market Movers"
              description="See which markets are moving the most. Top gainers and losers by price change with volume context."
              tier="free"
            />
            <FeatureCard
              icon={BarChart3}
              title="Advanced Charts"
              description="TradingView-powered charts with full price history. Candlestick, line, and area views."
              tier="free"
            />
            <FeatureCard
              icon={Users}
              title="Whale Tracker"
              description="Follow the smart money. See when top holders enter or exit positions across any market."
              tier="pro"
            />
            <FeatureCard
              icon={Bell}
              title="Price Alerts"
              description="Get notified via email or Slack when any market crosses your price threshold."
              tier="pro"
            />
            <FeatureCard
              icon={Shield}
              title="Portfolio Tracker"
              description="Connect your Polymarket wallet. Track PnL, open positions, and performance over time."
              tier="pro"
            />
            <FeatureCard
              icon={Brain}
              title="AI Briefings"
              description="Claude-powered daily intelligence reports. What moved, why, and what to watch next."
              tier="pro"
            />
          </div>
        </div>
      </section>

      {/* Pricing Preview */}
      <section className="py-16 px-4 border-t border-border">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-2xl font-bold mb-4">Simple, transparent pricing</h2>
          <p className="text-muted-foreground mb-12">
            Start free. Upgrade when you need more power.
          </p>

          <div className="grid md:grid-cols-3 gap-6 max-w-4xl mx-auto">
            <PricingCard
              tier="Free"
              price="$0"
              features={[
                "Market Explorer",
                "Delayed Whale Alerts",
                "3 Price Alerts",
                "Weekly Email Digest",
              ]}
              cta="Get Started"
              href="/auth"
            />
            <PricingCard
              tier="Starter"
              price="$49"
              period="/mo"
              features={[
                "Real-time Alerts",
                "Market Screener",
                "Unlimited Watchlists",
                "Daily AI Briefing",
              ]}
              cta="Start Starter"
              href="/pricing"
            />
            <PricingCard
              tier="Pro"
              price="$199"
              period="/mo"
              features={[
                "Flow Feed",
                "Smart Money Signals",
                "Advanced Portfolio",
                "Priority Support",
              ]}
              cta="Start Pro"
              href="/pricing"
              highlighted
            />
          </div>
        </div>
      </section>

      {/* Explore Links — SEO internal linking from indexed homepage */}
      <section className="py-12 px-4 border-t border-border">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-lg font-bold mb-6 text-center">Explore PolymarketFlow</h2>
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-3 text-sm">
            <Link href="/whale-tracker" className="terminal-card p-3 hover:border-primary/30 transition-colors"><span className="text-primary font-medium">Whale Tracker</span><p className="text-[10px] text-muted-foreground mt-0.5">Follow smart money</p></Link>
            <Link href="/tools" className="terminal-card p-3 hover:border-primary/30 transition-colors"><span className="text-primary font-medium">Free Tools</span><p className="text-[10px] text-muted-foreground mt-0.5">All Polymarket tools</p></Link>
            <Link href="/alerts-feed" className="terminal-card p-3 hover:border-primary/30 transition-colors"><span className="text-primary font-medium">Whale Alerts</span><p className="text-[10px] text-muted-foreground mt-0.5">Free delayed alerts</p></Link>
            <Link href="/scorecard" className="terminal-card p-3 hover:border-primary/30 transition-colors"><span className="text-primary font-medium">Scorecard</span><p className="text-[10px] text-muted-foreground mt-0.5">Performance data</p></Link>
            <Link href="/accuracy" className="terminal-card p-3 hover:border-primary/30 transition-colors"><span className="text-primary font-medium">Accuracy</span><p className="text-[10px] text-muted-foreground mt-0.5">Market accuracy data</p></Link>
            <Link href="/predictions/politics" className="terminal-card p-3 hover:border-primary/30 transition-colors"><span className="text-primary font-medium">Politics</span><p className="text-[10px] text-muted-foreground mt-0.5">Political predictions</p></Link>
            <Link href="/predictions/crypto" className="terminal-card p-3 hover:border-primary/30 transition-colors"><span className="text-primary font-medium">Crypto</span><p className="text-[10px] text-muted-foreground mt-0.5">Crypto predictions</p></Link>
            <Link href="/predictions/sports" className="terminal-card p-3 hover:border-primary/30 transition-colors"><span className="text-primary font-medium">Sports</span><p className="text-[10px] text-muted-foreground mt-0.5">Sports predictions</p></Link>
            <Link href="/blog/what-is-polymarket" className="terminal-card p-3 hover:border-primary/30 transition-colors"><span className="text-primary font-medium">What is Polymarket?</span><p className="text-[10px] text-muted-foreground mt-0.5">Complete guide</p></Link>
            <Link href={`/daily/${todayStr}`} className="terminal-card p-3 hover:border-primary/30 transition-colors"><span className="text-primary font-medium">Today&apos;s Odds</span><p className="text-[10px] text-muted-foreground mt-0.5">Daily snapshot</p></Link>
            <Link href="/odds" className="terminal-card p-3 hover:border-primary/30 transition-colors"><span className="text-primary font-medium">Live Odds Trackers</span><p className="text-[10px] text-muted-foreground mt-0.5">Evergreen odds pages</p></Link>
            <Link href="/odds/2026-midterms" className="terminal-card p-3 hover:border-primary/30 transition-colors"><span className="text-primary font-medium">2026 Midterm Odds</span><p className="text-[10px] text-muted-foreground mt-0.5">House, Senate, every race</p></Link>
            <Link href="/odds/fed-rate-cut" className="terminal-card p-3 hover:border-primary/30 transition-colors"><span className="text-primary font-medium">Fed Rate Cut Odds</span><p className="text-[10px] text-muted-foreground mt-0.5">Next FOMC, cuts in 2026</p></Link>
            <Link href="/biggest-polymarket-bets" className="terminal-card p-3 hover:border-primary/30 transition-colors"><span className="text-primary font-medium">Biggest Bets</span><p className="text-[10px] text-muted-foreground mt-0.5">Largest whale positions</p></Link>
            <Link href="/calendar" className="terminal-card p-3 hover:border-primary/30 transition-colors"><span className="text-primary font-medium">Resolution Calendar</span><p className="text-[10px] text-muted-foreground mt-0.5">What resolves next</p></Link>
            {perpsLive && <Link href="/perps" className="terminal-card p-3 hover:border-primary/30 transition-colors"><span className="text-primary font-medium">Polymarket Perps</span><p className="text-[10px] text-muted-foreground mt-0.5">Leverage, fees, calculator</p></Link>}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 px-4 border-t border-border text-center">
        <div className="max-w-2xl mx-auto">
          <Zap className="h-12 w-12 text-primary mx-auto mb-4" />
          <h2 className="text-3xl font-bold mb-4">
            Start tracking markets now
          </h2>
          <p className="text-muted-foreground mb-8">
            Free forever for basic features. No credit card required.
          </p>
          <Link
            href="/markets"
            className="inline-flex items-center gap-2 px-8 py-4 rounded-lg bg-primary text-primary-foreground text-lg font-semibold hover:bg-primary/90 transition-colors"
          >
            Explore Markets
            <ArrowRight className="h-5 w-5" />
          </Link>
        </div>
      </section>
    </div>
  );
}

function StatCard({ label, value }: { label: string; value: string }) {
  return (
    <div className="terminal-card p-4 text-center">
      <div className="font-mono text-xl font-bold text-primary glow-green">
        {value}
      </div>
      <div className="text-xs text-muted-foreground mt-1">{label}</div>
    </div>
  );
}

function FeatureCard({
  icon: Icon,
  title,
  description,
  tier,
}: {
  icon: React.ElementType;
  title: string;
  description: string;
  tier: "free" | "pro";
}) {
  return (
    <div className="terminal-card p-6 hover:border-primary/30 transition-colors">
      <div className="flex items-center gap-3 mb-3">
        <div className="p-2 rounded-md bg-primary/10">
          <Icon className="h-5 w-5 text-primary" />
        </div>
        <h3 className="font-semibold">{title}</h3>
        {tier !== "free" && (
          <span
            className="text-[10px] font-bold px-1.5 py-0.5 rounded bg-primary/20 text-primary"
          >
            {tier.toUpperCase()}
          </span>
        )}
      </div>
      <p className="text-sm text-muted-foreground leading-relaxed">
        {description}
      </p>
    </div>
  );
}

function PricingCard({
  tier,
  price,
  period,
  features,
  cta,
  href,
  highlighted,
}: {
  tier: string;
  price: string;
  period?: string;
  features: string[];
  cta: string;
  href: string;
  highlighted?: boolean;
}) {
  return (
    <div
      className={`terminal-card p-6 flex flex-col ${
        highlighted ? "border-primary ring-1 ring-primary/30" : ""
      }`}
    >
      {highlighted && (
        <div className="text-xs font-semibold text-primary mb-2">
          MOST POPULAR
        </div>
      )}
      <h3 className="text-lg font-bold">{tier}</h3>
      <div className="mt-2 mb-4">
        <span className="text-3xl font-bold font-mono">{price}</span>
        {period && (
          <span className="text-muted-foreground text-sm">{period}</span>
        )}
      </div>
      <ul className="space-y-2 mb-6 flex-1">
        {features.map((f) => (
          <li key={f} className="flex items-center gap-2 text-sm text-muted-foreground">
            <span className="text-primary">+</span>
            {f}
          </li>
        ))}
      </ul>
      <Link
        href={href}
        className={`block text-center py-2.5 rounded-md text-sm font-semibold transition-colors ${
          highlighted
            ? "bg-primary text-primary-foreground hover:bg-primary/90"
            : "border border-border hover:bg-accent"
        }`}
      >
        {cta}
      </Link>
    </div>
  );
}
