import { NextRequest, NextResponse } from "next/server"
import { GoogleGenerativeAI } from "@google/generative-ai"

export async function POST(req: NextRequest) {
  try {
    const { symbol, candles, indicators } = await req.json()
    const recentCandles = candles.slice(-20)

    const client = new GoogleGenerativeAI(process.env.GEMINI_API_KEY!)
    const model = client.getGenerativeModel({ model: "gemini-2.0-flash" })

    const prompt = `You are a professional forex analyst. Analyse this forex pair and respond ONLY with a valid JSON object, no markdown, no backticks, no explanation outside the JSON.

Pair: ${symbol}
Recent 20 candles (1H OHLCV): ${JSON.stringify(recentCandles)}
ATR: ${JSON.stringify(indicators)}

Respond with this exact JSON structure:
{
  "summary": "2-3 sentence general market observation",
  "longReasoning": "1-2 sentences explaining why the long position makes sense",
  "shortReasoning": "1-2 sentences explaining why the short position makes sense",
  "bias": "bullish or bearish or neutral"
}`

    const result = await model.generateContent(prompt)
    const text = result.response.text()
    const clean = text.replace(/```json|```/g, "").trim()
    const observation = JSON.parse(clean)
    return NextResponse.json(observation)

  } catch (err) {
    console.error("Observe route error:", err)
    return NextResponse.json(
      { error: "Failed to get AI observation", detail: String(err) },
      { status: 500 }
    )
  }
}