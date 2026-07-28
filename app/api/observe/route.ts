import { NextRequest, NextResponse } from "next/server"
import OpenAI from "openai"

export async function POST(req: NextRequest) {
  try {
    const { symbol, candles, indicators } = await req.json()
    const recentCandles = candles.slice(-20)

    const client = new OpenAI({ apiKey: process.env.OPENAI_API_KEY })

    const prompt = `You are a decisive professional forex analyst. Traders are relying on you for a clear, actionable call — not a vague summary. Analyse this pair and commit to ONE recommendation.

Pair: ${symbol}
Recent 20 candles (1H OHLCV, oldest to newest): ${JSON.stringify(recentCandles)}
ATR: ${indicators.atr}
Long setup: Entry ${indicators.long.entry}, TP ${indicators.long.takeProfit}, SL ${indicators.long.stopLoss}
Short setup: Entry ${indicators.short.entry}, TP ${indicators.short.takeProfit}, SL ${indicators.short.stopLoss}

Look at momentum, trend direction over the last 20 candles, and where price sits relative to recent structure. Decide:
- "long" if bullish momentum favours the long setup
- "short" if bearish momentum favours the short setup
- "wait" if price is choppy/ranging with no clear edge either way

Respond ONLY with valid JSON, no markdown, no backticks, no text outside the JSON:
{
  "recommendation": "long" or "short" or "wait",
  "confidence": "high" or "medium" or "low",
  "summary": "2-3 sentences on what the price action is doing right now and why it supports your call",
  "longReasoning": "1-2 sentences specifically on the long setup — why it works or why it doesn't right now",
  "shortReasoning": "1-2 sentences specifically on the short setup — why it works or why it doesn't right now",
  "bias": "bullish" or "bearish" or "neutral"
}`

    const completion = await client.chat.completions.create({
      model: "gpt-4o-mini",
      messages: [{ role: "user", content: prompt }],
      response_format: { type: "json_object" },
    })

    const text = completion.choices[0].message.content ?? "{}"
    const observation = JSON.parse(text)
    return NextResponse.json(observation)

  } catch (err) {
    console.error("Observe route error:", err)
    return NextResponse.json(
      { error: "Failed to get AI observation", detail: String(err) },
      { status: 500 }
    )
  }
}