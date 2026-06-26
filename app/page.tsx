"use client"

import { useState } from "react"
import Navbar from "@/components/layout/Navbar"
import PairSearch from "@/components/layout/PairSearch"
import PairChart from "@/components/chart/PairChart"
import IndicatorCards from "@/components/chart/IndicatorCards"
import { fetchCandles } from "@/services/twelvedata"
import { calculateIndicators } from "@/lib/indicators"
import { PairData,  AIObservation } from "@/types"
import AIObservationCard from "@/components/chart/AIObservation"



export default function Home() {
  const [pairData, setPairData] = useState<PairData | null>(null)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState("")
  const [observation, setObservation] = useState<AIObservation | null>(null)
  const [observationLoading, setObservationLoading] = useState(false)

async function handleValidPair(symbol: string) {
  setLoading(true)
  setError("")
  setPairData(null)
  setObservation(null)

  try {
    const candles = await fetchCandles(symbol)
    const indicators = calculateIndicators(candles, symbol)
    const price = candles[candles.length - 1].close

    setPairData({
      symbol,
      price,
      candles,
      indicators,
      observation: null,
      fetchedAt: new Date().toISOString(),
    })

    setLoading(false)

    // Now fetch AI observation with the data we just got
    setObservationLoading(true)
    try {
    const res = await fetch("/api/observe", {
  method: "POST",
  headers: { "Content-Type": "application/json" },
  body: JSON.stringify({ symbol, candles, indicators }),
})
const obs = await res.json()
setObservation(obs)
} catch (err) {
  console.error("Observation fetch error:", err)
  setObservation(null)
} finally {
  setObservationLoading(false)
}

  } catch (err) {
    setError("Failed to load pair data. Please try again.")
    setLoading(false)
  }
}

  return (
    <main className="min-h-screen">
      <Navbar />
      <div className="pt-24 px-4 pb-10 max-w-5xl mx-auto flex flex-col gap-8">
        {/* Search */}
        <div className="flex flex-col items-center gap-4">
          <div className="text-center">
            <h1 className="text-3xl font-bold text-[var(--text-primary)] mb-2">
              Analyse any forex pair
            </h1>
            <p className="text-sm text-[var(--text-secondary)]">
              Enter a pair to get a live chart, AI observation and trade levels
            </p>
          </div>
          <PairSearch onValidPair={handleValidPair} />
        </div>

        {/* Loading state */}
        {loading && (
          <div className="flex items-center justify-center py-20">
            <div className="flex flex-col items-center gap-3">
              <div className="w-8 h-8 rounded-full border-2 border-[var(--accent)] border-t-transparent animate-spin" />
              <p className="text-sm text-[var(--text-secondary)]">Fetching pair data...</p>
            </div>
          </div>
        )}

        {/* Error state */}
        {error && (
          <div className="text-center py-10">
            <p className="text-sm text-[var(--short)]">{error}</p>
          </div>
        )}

        {/* Chart */}
       {pairData && !loading && (
  <div className="flex flex-col gap-4">
    <PairChart
      candles={pairData.candles}
      indicators={pairData.indicators}
      symbol={pairData.symbol}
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
    </main>
  )
}