import { Candle, Indicators, PositionLevels } from "@/types"

const ATR_PERIOD = 14
const ATR_MULTIPLIER = 1.5
const RR_RATIO = 2

function trueRange(candle: Candle, prev: Candle): number {
  return Math.max(
    candle.high - candle.low,
    Math.abs(candle.high - prev.close),
    Math.abs(candle.low - prev.close)
  )
}

function calculateATR(candles: Candle[]): number {
  if (candles.length < ATR_PERIOD + 1) return 0

  const recent = candles.slice(-(ATR_PERIOD + 1))
  const trs = recent.slice(1).map((c, i) => trueRange(c, recent[i]))
  return trs.reduce((sum, tr) => sum + tr, 0) / ATR_PERIOD
}

function toPips(distance: number, symbol: string): number {
  const isJPY = symbol.includes("JPY")
  return Math.round(distance / (isJPY ? 0.01 : 0.0001))
}

export function calculateIndicators(candles: Candle[], symbol: string): Indicators {
  const atr = calculateATR(candles)
  const entry = candles[candles.length - 1].close
  const slDistance = atr * ATR_MULTIPLIER
  const tpDistance = slDistance * RR_RATIO

  const long: PositionLevels = {
    entry,
    stopLoss: entry - slDistance,
    takeProfit: entry + tpDistance,
    pips: toPips(tpDistance, symbol),
    rr: `1:${RR_RATIO}`,
  }

  const short: PositionLevels = {
    entry,
    stopLoss: entry + slDistance,
    takeProfit: entry - tpDistance,
    pips: toPips(tpDistance, symbol),
    rr: `1:${RR_RATIO}`,
  }

  return { atr, long, short }
}