"use client"

import { useEffect, useRef } from "react"
import { createChart, IChartApi, CandlestickSeries, PriceLineOptions, LineStyle } from "lightweight-charts"
import { Candle, Indicators } from "@/types"
import { Star, Loader2 } from "lucide-react"

interface PairChartProps {
  candles: Candle[]
  indicators: Indicators
  symbol: string
  isSaved?: boolean
  onToggleSave?: () => void
  savingWatchlist?: boolean
}

export default function PairChart({ candles, indicators, symbol, isSaved, onToggleSave, savingWatchlist }: PairChartProps) {
  const containerRef = useRef<HTMLDivElement>(null)
  const chartRef = useRef<IChartApi | null>(null)

  useEffect(() => {
    if (!containerRef.current || candles.length === 0) return

    if (chartRef.current) {
      try {
        chartRef.current.remove()
      } catch (e) {
        // already disposed
      }
      chartRef.current = null
    }

    const isMobile = window.innerWidth < 640
    const chart = createChart(containerRef.current, {
      width: containerRef.current.clientWidth,
      height: isMobile ? 300 : 420,
      layout: {
        background: { color: "#111827" },
        textColor: "#8899aa",
      },
      grid: {
        vertLines: { color: "#1e2d45" },
        horzLines: { color: "#1e2d45" },
      },
      crosshair: {
        vertLine: { color: "#00d4aa" },
        horzLine: { color: "#00d4aa" },
      },
      rightPriceScale: {
        borderColor: "#1e2d45",
      },
      timeScale: {
        borderColor: "#1e2d45",
        timeVisible: true,
      },
    })

    chartRef.current = chart

    const candleSeries = chart.addSeries(CandlestickSeries, {
      upColor: "#22c55e",
      downColor: "#ef4444",
      borderUpColor: "#22c55e",
      borderDownColor: "#ef4444",
      wickUpColor: "#22c55e",
      wickDownColor: "#ef4444",
    })

    candleSeries.setData(
      candles.map((c) => ({
        ...c,
        time: c.time as unknown as import("lightweight-charts").Time,
      }))
    )

    candleSeries.createPriceLine({
      price: indicators.long.takeProfit,
      color: "#22c55e",
      lineWidth: 1,
      lineStyle: LineStyle.Dashed,
      axisLabelVisible: true,
      title: "Long TP",
    } as PriceLineOptions)

    candleSeries.createPriceLine({
      price: indicators.long.stopLoss,
      color: "#ef4444",
      lineWidth: 1,
      lineStyle: LineStyle.Dashed,
      axisLabelVisible: true,
      title: "Long SL",
    } as PriceLineOptions)

    candleSeries.createPriceLine({
      price: indicators.short.takeProfit,
      color: "#22c55e",
      lineWidth: 1,
      lineStyle: LineStyle.Dashed,
      axisLabelVisible: true,
      title: "Short TP",
    } as PriceLineOptions)

    candleSeries.createPriceLine({
      price: indicators.short.stopLoss,
      color: "#ef4444",
      lineWidth: 1,
      lineStyle: LineStyle.Dashed,
      axisLabelVisible: true,
      title: "Short SL",
    } as PriceLineOptions)

    candleSeries.createPriceLine({
      price: indicators.long.entry,
      color: "#00d4aa",
      lineWidth: 1,
      lineStyle: LineStyle.Solid,
      axisLabelVisible: true,
      title: "Entry",
    } as PriceLineOptions)

    chart.timeScale().fitContent()
    chart.timeScale().scrollToPosition(-10, false)

    const handleResize = () => {
      if (containerRef.current) {
        const nowMobile = window.innerWidth < 640
        chart.applyOptions({
          width: containerRef.current.clientWidth,
          height: nowMobile ? 300 : 420,
        })
      }
    }

    window.addEventListener("resize", handleResize)
    return () => {
      window.removeEventListener("resize", handleResize)
      try {
        chart.remove()
      } catch (e) {
        // already disposed
      }
    }
  }, [candles, indicators])

  return (
    <div className="w-full rounded-2xl overflow-hidden border border-[var(--border)] bg-[var(--surface)] animate-in shadow-[0_8px_32px_rgba(0,0,0,0.4)]">
      <div className="px-3 sm:px-5 py-3 sm:py-4 border-b border-[var(--border)] flex items-center justify-between gap-2 bg-[var(--surface-elevated)]">
        <div className="flex items-center gap-2 sm:gap-3 min-w-0">
          {onToggleSave && (
            <button
              onClick={onToggleSave}
              disabled={savingWatchlist}
              className="flex items-center justify-center w-6 h-6 sm:w-7 sm:h-7 rounded-lg hover:bg-[var(--surface)] transition-colors disabled:opacity-50 shrink-0"
              title={isSaved ? "Remove from watchlist" : "Add to watchlist"}
            >
              {savingWatchlist ? (
                <Loader2 className="w-3.5 h-3.5 sm:w-4 sm:h-4 animate-spin text-[var(--text-muted)]" />
              ) : (
                <Star
                  className={`w-3.5 h-3.5 sm:w-4 sm:h-4 transition-colors ${
                    isSaved ? "fill-[var(--accent)] text-[var(--accent)]" : "text-[var(--text-muted)] hover:text-[var(--accent)]"
                  }`}
                />
              )}
            </button>
          )}
          <span className="font-display font-bold text-sm sm:text-base text-[var(--text-primary)] truncate">{symbol}</span>
          <span className="font-mono text-base sm:text-lg text-[var(--accent)] truncate">
            {candles.length > 0 ? candles[candles.length - 1].close.toFixed(symbol.includes("JPY") ? 2 : 4) : "—"}
          </span>
        </div>
        <div className="flex items-center gap-1.5 sm:gap-2 text-[10px] sm:text-xs font-mono text-[var(--text-muted)] shrink-0">
          <span className="px-1.5 sm:px-2 py-0.5 sm:py-1 rounded-md bg-[var(--surface)] border border-[var(--border)]">1H</span>
          <span className="hidden sm:inline">ATR-based levels</span>
        </div>
      </div>
      <div ref={containerRef} />
    </div>
  )
}