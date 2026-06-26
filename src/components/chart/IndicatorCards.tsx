import { Indicators } from "@/types"
import { TrendingUp, TrendingDown } from "lucide-react"

interface IndicatorCardsProps {
  indicators: Indicators
  symbol: string
}

function formatPrice(price: number, symbol: string): string {
  const isJPY = symbol.includes("JPY")
  return price.toFixed(isJPY ? 2 : 4)
}

export default function IndicatorCards({ indicators, symbol }: IndicatorCardsProps) {
  const { long, short } = indicators

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
      {/* Long Card */}
      <div className="rounded-xl border border-[var(--long)] bg-[var(--long-dim)] p-5 flex flex-col gap-4">
        <div className="flex items-center gap-2">
          <div className="flex items-center justify-center w-8 h-8 rounded-lg bg-[var(--long)] bg-opacity-20">
            <TrendingUp className="w-4 h-4 text-[var(--long)]" />
          </div>
          <div>
            <p className="text-sm font-semibold text-[var(--long)]">Long Position</p>
            <p className="text-xs text-[var(--text-muted)]">Buy · RR {long.rr}</p>
          </div>
        </div>

        <div className="flex flex-col gap-2">
          <div className="flex justify-between items-center">
            <span className="text-xs text-[var(--text-muted)]">Entry</span>
            <span className="text-sm font-mono text-[var(--text-primary)]">
              {formatPrice(long.entry, symbol)}
            </span>
          </div>
          <div className="flex justify-between items-center">
            <span className="text-xs text-[var(--text-muted)]">Take Profit</span>
            <span className="text-sm font-mono text-[var(--long)] font-semibold">
              {formatPrice(long.takeProfit, symbol)}
              <span className="text-xs ml-1 text-[var(--text-muted)]">+{long.pips} pips</span>
            </span>
          </div>
          <div className="flex justify-between items-center">
            <span className="text-xs text-[var(--text-muted)]">Stop Loss</span>
            <span className="text-sm font-mono text-[var(--short)] font-semibold">
              {formatPrice(long.stopLoss, symbol)}
              <span className="text-xs ml-1 text-[var(--text-muted)]">-{long.pips / 2} pips</span>
            </span>
          </div>
        </div>
      </div>

      {/* Short Card */}
      <div className="rounded-xl border border-[var(--short)] bg-[var(--short-dim)] p-5 flex flex-col gap-4">
        <div className="flex items-center gap-2">
          <div className="flex items-center justify-center w-8 h-8 rounded-lg bg-[var(--short)] bg-opacity-20">
            <TrendingDown className="w-4 h-4 text-[var(--short)]" />
          </div>
          <div>
            <p className="text-sm font-semibold text-[var(--short)]">Short Position</p>
            <p className="text-xs text-[var(--text-muted)]">Sell · RR {short.rr}</p>
          </div>
        </div>

        <div className="flex flex-col gap-2">
          <div className="flex justify-between items-center">
            <span className="text-xs text-[var(--text-muted)]">Entry</span>
            <span className="text-sm font-mono text-[var(--text-primary)]">
              {formatPrice(short.entry, symbol)}
            </span>
          </div>
          <div className="flex justify-between items-center">
            <span className="text-xs text-[var(--text-muted)]">Take Profit</span>
            <span className="text-sm font-mono text-[var(--long)] font-semibold">
              {formatPrice(short.takeProfit, symbol)}
              <span className="text-xs ml-1 text-[var(--text-muted)]">+{short.pips} pips</span>
            </span>
          </div>
          <div className="flex justify-between items-center">
            <span className="text-xs text-[var(--text-muted)]">Stop Loss</span>
            <span className="text-sm font-mono text-[var(--short)] font-semibold">
              {formatPrice(short.stopLoss, symbol)}
              <span className="text-xs ml-1 text-[var(--text-muted)]">-{short.pips / 2} pips</span>
            </span>
          </div>
        </div>
      </div>
    </div>
  )
}