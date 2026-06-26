"use client"

import { useEffect, useRef } from "react"
import { createChart, IChartApi, CandlestickSeries, PriceLineOptions, LineStyle } from "lightweight-charts"
import { Candle, Indicators } from "@/types"

interface PairChartProps {
  candles: Candle[]
  indicators: Indicators
  symbol: string
}

export default function PairChart({ candles, indicators, symbol }: PairChartProps) {
  const containerRef = useRef<HTMLDivElement>(null)
  const chartRef = useRef<IChartApi | null>(null)

  useEffect(() => {
    if (!containerRef.current || candles.length === 0) return

    // Clean up any existing chart
   if (chartRef.current) {
  try {
    chartRef.current.remove()
  } catch (e) {
    // already disposed
  }
  chartRef.current = null
}
    // Create the chart
    const chart = createChart(containerRef.current, {
      width: containerRef.current.clientWidth,
      height: 420,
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

    // Add candlestick series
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

    // Long TP line
    candleSeries.createPriceLine({
      price: indicators.long.takeProfit,
      color: "#22c55e",
      lineWidth: 1,
      lineStyle: LineStyle.Dashed,
      axisLabelVisible: true,
      title: "Long TP",
    } as PriceLineOptions)

    // Long SL line
    candleSeries.createPriceLine({
      price: indicators.long.stopLoss,
      color: "#ef4444",
      lineWidth: 1,
      lineStyle: LineStyle.Dashed,
      axisLabelVisible: true,
      title: "Long SL",
    } as PriceLineOptions)

    // Short TP line
    candleSeries.createPriceLine({
      price: indicators.short.takeProfit,
      color: "#22c55e",
      lineWidth: 1,
      lineStyle: LineStyle.Dashed,
      axisLabelVisible: true,
      title: "Short TP",
    } as PriceLineOptions)

    // Short SL line
    candleSeries.createPriceLine({
      price: indicators.short.stopLoss,
      color: "#ef4444",
      lineWidth: 1,
      lineStyle: LineStyle.Dashed,
      axisLabelVisible: true,
      title: "Short SL",
    } as PriceLineOptions)

    // Entry line
    candleSeries.createPriceLine({
      price: indicators.long.entry,
      color: "#00d4aa",
      lineWidth: 1,
      lineStyle: LineStyle.Solid,
      axisLabelVisible: true,
      title: "Entry",
    } as PriceLineOptions)

    // Fit all candles in view
    chart.timeScale().fitContent()
    chart.timeScale().scrollToPosition(-10, false)

    // Handle resize
    const handleResize = () => {
      if (containerRef.current) {
        chart.applyOptions({ width: containerRef.current.clientWidth })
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
    <div className="w-full rounded-xl overflow-hidden border border-[var(--border)]">
      <div className="px-4 py-3 border-b border-[var(--border)] flex items-center justify-between">
        <span className="text-sm font-semibold text-[var(--text-primary)]">{symbol}</span>
        <span className="text-xs text-[var(--text-muted)]">1H · ATR-based levels</span>
      </div>
      <div ref={containerRef} />
    </div>
  )
}