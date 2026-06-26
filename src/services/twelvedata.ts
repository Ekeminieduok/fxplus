import { Candle } from "@/types"

const BASE_URL = "https://api.twelvedata.com"
const API_KEY = process.env.NEXT_PUBLIC_TWELVE_DATA_KEY!

export async function validatePair(symbol: string): Promise<boolean> {
  const res = await fetch(
    `${BASE_URL}/price?symbol=${symbol}&apikey=${API_KEY}`
  )
  const data = await res.json()
  return !data.code
}

export async function fetchCandles(symbol: string): Promise<Candle[]> {
  const res = await fetch(
    `${BASE_URL}/time_series?symbol=${symbol}&interval=1h&outputsize=100&apikey=${API_KEY}`
  )
  const data = await res.json()

  if (data.code || !data.values) {
    throw new Error(data.message || "Failed to fetch candles")
  }

  return data.values
    .map((v: Record<string, string>) => ({
      time: Math.floor(new Date(v.datetime).getTime() / 1000),
      open: parseFloat(v.open),
      high: parseFloat(v.high),
      low: parseFloat(v.low),
      close: parseFloat(v.close),
      volume: parseFloat(v.volume ?? "0"),
    }))
    .reverse()
}

export async function fetchPrice(symbol: string): Promise<number> {
  const res = await fetch(
    `${BASE_URL}/price?symbol=${symbol}&apikey=${API_KEY}`
  )
  const data = await res.json()
  if (data.code) throw new Error(data.message)
  return parseFloat(data.price)
}