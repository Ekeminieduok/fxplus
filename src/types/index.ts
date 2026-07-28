
export interface Candle {
    time: number;
    open: number;
    high: number;
    low: number;            //every candle has these 6 values.
    close: number;
    volume: number;
    
}

export interface PositionLevels {
    entry: number;
    takeProfit: number;
    stopLoss: number;
    pips: number;               //every position while trading
    rr: string;
}

export interface Indicators {
  atr: number
  long: PositionLevels
  short: PositionLevels
}

export interface AIObservation {
  recommendation: "long" | "short" | "wait"
  confidence: "high" | "medium" | "low"
  summary: string                         //response from sending chart data
  longReasoning: string
  shortReasoning: string
  bias: "bullish" | "bearish" | "neutral"
}


export interface PairData {
  symbol: string
  price: number
  candles: Candle[]
  indicators: Indicators
  observation: AIObservation | null   //everything about the pair is listed here
  fetchedAt: string
}

export interface WatchlistItem {
  id: string
  symbol: string
  addedAt: string           //data that gets saved to Firestore regarding pair data
  lastPrice?: number
  bias?: "bullish" | "bearish" | "neutral"
}

export interface AppUser {
  uid: string       //unique identifier for the user from Firebase Auth
  email: string | null          //logged in user from Firebase Auth
  displayName: string | null
}