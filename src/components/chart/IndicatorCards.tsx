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
    <div className="grid grid-cols-1 md:grid-cols-2 gap-3 sm:gap-4 animate-in" style={{ animationDelay: "0.1s" }}>
      {/* Long Card */}
      <div className="relative rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-4 sm:p-5 flex flex-col gap-3 sm:gap-4 overflow-hidden group hover:border-[var(--long)] hover:border-opacity-40 transition-colors">
        <div className="absolute top-0 right-0 w-32 h-32 bg-[var(--long)] opacity-[0.03] rounded-full blur-3xl group-hover:opacity-[0.06] transition-opacity" />

        <div className="flex items-center justify-between relative z-10 gap-2">
          <div className="flex items-center gap-2 sm:gap-2.5 min-w-0">
            <div className="flex items-center justify-center w-8 h-8 sm:w-9 sm:h-9 rounded-xl bg-[var(--long-dim)] border border-[var(--long)] border-opacity-20 shrink-0">
              <TrendingUp className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-[var(--long)]" />
            </div>
            <div className="min-w-0">
              <p className="text-sm font-display font-semibold text-[var(--text-primary)]">Long</p>
              <p className="text-xs text-[var(--text-muted)] font-mono">BUY</p>
            </div>
          </div>
          <span className="text-[10px] sm:text-xs font-mono px-1.5 sm:px-2 py-0.5 sm:py-1 rounded-md bg-[var(--long-dim)] text-[var(--long)] border border-[var(--long)] border-opacity-20 shrink-0 whitespace-nowrap">
            RR {long.rr}
          </span>
        </div>

        <div className="flex flex-col gap-2 sm:gap-2.5 relative z-10">
          <div className="flex justify-between items-center py-1.5 sm:py-2 border-b border-[var(--border-subtle)]">
            <span className="text-[10px] sm:text-xs text-[var(--text-muted)] uppercase tracking-wide">Entry</span>
            <span className="text-xs sm:text-sm font-mono text-[var(--text-primary)] font-medium">
              {formatPrice(long.entry, symbol)}
            </span>
          </div>
          <div className="flex justify-between items-center py-1.5 sm:py-2 border-b border-[var(--border-subtle)]">
            <span className="text-[10px] sm:text-xs text-[var(--text-muted)] uppercase tracking-wide">Take Profit</span>
            <div className="flex items-center gap-1.5 sm:gap-2">
              <span className="text-[10px] sm:text-xs font-mono text-[var(--text-muted)]">+{long.pips}p</span>
              <span className="text-xs sm:text-sm font-mono text-[var(--long)] font-semibold">
                {formatPrice(long.takeProfit, symbol)}
              </span>
            </div>
          </div>
          <div className="flex justify-between items-center py-1.5 sm:py-2">
            <span className="text-[10px] sm:text-xs text-[var(--text-muted)] uppercase tracking-wide">Stop Loss</span>
            <div className="flex items-center gap-1.5 sm:gap-2">
              <span className="text-[10px] sm:text-xs font-mono text-[var(--text-muted)]">-{Math.round(long.pips / 2)}p</span>
              <span className="text-xs sm:text-sm font-mono text-[var(--short)] font-semibold">
                {formatPrice(long.stopLoss, symbol)}
              </span>
            </div>
          </div>
        </div>
      </div>

      {/* Short Card */}
      <div className="relative rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-4 sm:p-5 flex flex-col gap-3 sm:gap-4 overflow-hidden group hover:border-[var(--short)] hover:border-opacity-40 transition-colors">
        <div className="absolute top-0 right-0 w-32 h-32 bg-[var(--short)] opacity-[0.03] rounded-full blur-3xl group-hover:opacity-[0.06] transition-opacity" />

        <div className="flex items-center justify-between relative z-10 gap-2">
          <div className="flex items-center gap-2 sm:gap-2.5 min-w-0">
            <div className="flex items-center justify-center w-8 h-8 sm:w-9 sm:h-9 rounded-xl bg-[var(--short-dim)] border border-[var(--short)] border-opacity-20 shrink-0">
              <TrendingDown className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-[var(--short)]" />
            </div>
            <div className="min-w-0">
              <p className="text-sm font-display font-semibold text-[var(--text-primary)]">Short</p>
              <p className="text-xs text-[var(--text-muted)] font-mono">SELL</p>
            </div>
          </div>
          <span className="text-[10px] sm:text-xs font-mono px-1.5 sm:px-2 py-0.5 sm:py-1 rounded-md bg-[var(--short-dim)] text-[var(--short)] border border-[var(--short)] border-opacity-20 shrink-0 whitespace-nowrap">
            RR {short.rr}
          </span>
        </div>

        <div className="flex flex-col gap-2 sm:gap-2.5 relative z-10">
          <div className="flex justify-between items-center py-1.5 sm:py-2 border-b border-[var(--border-subtle)]">
            <span className="text-[10px] sm:text-xs text-[var(--text-muted)] uppercase tracking-wide">Entry</span>
            <span className="text-xs sm:text-sm font-mono text-[var(--text-primary)] font-medium">
              {formatPrice(short.entry, symbol)}
            </span>
          </div>
          <div className="flex justify-between items-center py-1.5 sm:py-2 border-b border-[var(--border-subtle)]">
            <span className="text-[10px] sm:text-xs text-[var(--text-muted)] uppercase tracking-wide">Take Profit</span>
            <div className="flex items-center gap-1.5 sm:gap-2">
              <span className="text-[10px] sm:text-xs font-mono text-[var(--text-muted)]">+{short.pips}p</span>
              <span className="text-xs sm:text-sm font-mono text-[var(--long)] font-semibold">
                {formatPrice(short.takeProfit, symbol)}
              </span>
            </div>
          </div>
          <div className="flex justify-between items-center py-1.5 sm:py-2">
            <span className="text-[10px] sm:text-xs text-[var(--text-muted)] uppercase tracking-wide">Stop Loss</span>
            <div className="flex items-center gap-1.5 sm:gap-2">
              <span className="text-[10px] sm:text-xs font-mono text-[var(--text-muted)]">-{Math.round(short.pips / 2)}p</span>
              <span className="text-xs sm:text-sm font-mono text-[var(--short)] font-semibold">
                {formatPrice(short.stopLoss, symbol)}
              </span>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}