"use client";

import { useState } from "react";
import Navbar from "@/components/layout/Navbar";
import PairSearch from "@/components/layout/PairSearch";
import PairChart from "@/components/chart/PairChart";
import IndicatorCards from "@/components/chart/IndicatorCards";
import { fetchCandles } from "@/services/twelvedata";
import { calculateIndicators } from "@/lib/indicators";
import { PairData, AIObservation } from "@/types";
import AIObservationCard from "@/components/chart/AIObservation";
import WatchlistSidebar from "@/components/watchlist/WatchlistSidebar";
import { useAuth } from "@/hooks/useAuth";
import {
  getWatchlist,
  addToWatchlist,
  removeFromWatchlist,
} from "@/services/watchlist";

export default function Home() {
  const [pairData, setPairData] = useState<PairData | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [observation, setObservation] = useState<AIObservation | null>(null);
  const [observationLoading, setObservationLoading] = useState(false);
  const { user } = useAuth();
  const [watchlistRefresh, setWatchlistRefresh] = useState(0);
  const [isSaved, setIsSaved] = useState(false);
  const [savingWatchlist, setSavingWatchlist] = useState(false);
  const [savedItemId, setSavedItemId] = useState<string | null>(null);

  async function handleValidPair(symbol: string) {
    setLoading(true);
    setError("");
    setPairData(null);
    setObservation(null);

    try {
      const candles = await fetchCandles(symbol);
      const indicators = calculateIndicators(candles, symbol);
      const price = candles[candles.length - 1].close;

      setPairData({
        symbol,
        price,
        candles,
        indicators,
        observation: null,
        fetchedAt: new Date().toISOString(),
      });
      if (user) {
        const list = await getWatchlist(user.uid);
        const existing = list.find((i) => i.symbol === symbol);
        setIsSaved(!!existing);
        setSavedItemId(existing?.id ?? null);
      } else {
        setIsSaved(false);
        setSavedItemId(null);
      }

      setLoading(false);

      // Now fetch AI observation with the data we just got
      setObservationLoading(true);
      try {
        const res = await fetch("/api/observe", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ symbol, candles, indicators }),
        });
        const obs = await res.json();
        setObservation(obs);
      } catch (err) {
        console.error("Observation fetch error:", err);
        setObservation(null);
      } finally {
        setObservationLoading(false);
      }
    } catch (err) {
      setError("Failed to load pair data. Please try again.");
      setLoading(false);
    }
  }

  async function handleToggleSave() {
    if (!user || !pairData) return;
    setSavingWatchlist(true);
    try {
      if (isSaved && savedItemId) {
        await removeFromWatchlist(savedItemId);
        setIsSaved(false);
        setSavedItemId(null);
      } else {
        await addToWatchlist(user.uid, pairData.symbol);
        setIsSaved(true);
      }
      setWatchlistRefresh((prev) => prev + 1);
    } finally {
      setSavingWatchlist(false);
    }
  }

  return (
    <main className="min-h-screen">
      <Navbar />
      <div className="pt-28 sm:pt-32 px-3 sm:px-4 pb-10 max-w-6xl mx-auto flex flex-col lg:flex-row gap-4 sm:gap-6 items-start">
        {/* Main content — shows first on mobile, right side on desktop */}
        <div className="flex-1 w-full min-w-0 flex flex-col gap-6 sm:gap-8 order-2 lg:order-1">
          {/* Search */}
          <div className="flex flex-col items-center gap-4 sm:gap-6 text-center relative z-10">
            <div className="animate-in w-full">
              <div className="inline-flex items-center gap-2 px-2.5 sm:px-3 py-1 rounded-full border border-[var(--accent)] border-opacity-30 bg-[var(--accent-dim)] text-[10px] sm:text-xs font-mono text-[var(--accent)] mb-4 sm:mb-5">
                <span className="w-1.5 h-1.5 rounded-full bg-[var(--accent)] glow-pulse shrink-0" />
                LIVE MARKET DATA
              </div>
              <h1 className="text-3xl sm:text-4xl md:text-6xl font-display font-bold text-[var(--text-primary)] mb-2 sm:mb-3 tracking-tight px-1">
                Analyse any{" "}
                <span className="text-[var(--accent)]">forex pair</span>
              </h1>
              <p className="text-sm sm:text-base text-[var(--text-secondary)] max-w-md mx-auto px-2">
                Live charts, ATR-based trade levels, and AI market observations
                in seconds.
              </p>
            </div>

            <div
              className="w-full max-w-xl animate-in"
              style={{ animationDelay: "0.1s" }}
            >
              <PairSearch onValidPair={handleValidPair} />
            </div>
          </div>

          {/* Loading state */}
          {loading && (
            <div className="flex items-center justify-center py-14 sm:py-20">
              <div className="flex flex-col items-center gap-3">
                <div className="w-7 h-7 sm:w-8 sm:h-8 rounded-full border-2 border-[var(--accent)] border-t-transparent animate-spin" />
                <p className="text-xs sm:text-sm text-[var(--text-secondary)]">
                  Fetching pair data...
                </p>
              </div>
            </div>
          )}

          {/* Error state */}
          {error && (
            <div className="text-center py-8 sm:py-10 px-2">
              <p className="text-xs sm:text-sm text-[var(--short)]">{error}</p>
            </div>
          )}

          {/* Chart */}
          {pairData && !loading && (
            <div className="flex flex-col gap-3 sm:gap-4 w-full min-w-0">
              <PairChart
                candles={pairData.candles}
                indicators={pairData.indicators}
                symbol={pairData.symbol}
                isSaved={isSaved}
                onToggleSave={handleToggleSave}
                savingWatchlist={savingWatchlist}
              />
              <IndicatorCards
                indicators={pairData.indicators}
                symbol={pairData.symbol}
              />

              <AIObservationCard
                observation={observation}
                loading={observationLoading}
              />
            </div>
          )}
        </div>

        {/* Watchlist — shows second on mobile, left side on desktop */}
        <div className="w-full lg:w-64 shrink-0 order-1 lg:order-2">
          <WatchlistSidebar
            onSelectPair={handleValidPair}
            refreshKey={watchlistRefresh}
          />
        </div>
      </div>
    </main>
  );
}