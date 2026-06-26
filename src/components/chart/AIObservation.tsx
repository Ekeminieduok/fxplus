import { AIObservation } from "@/types"
import { TrendingUp, TrendingDown, Minus } from "lucide-react"

interface AIObservationProps {
  observation: AIObservation | null
  loading: boolean
}

function BiasTag({ bias }: { bias: AIObservation["bias"] }) {
  if (bias === "bullish") return (
    <span className="flex items-center gap-1 text-xs font-semibold text-[var(--long)] bg-[var(--long-dim)] px-2 py-1 rounded-full">
      <TrendingUp className="w-3 h-3" /> Bullish
    </span>
  )
  if (bias === "bearish") return (
    <span className="flex items-center gap-1 text-xs font-semibold text-[var(--short)] bg-[var(--short-dim)] px-2 py-1 rounded-full">
      <TrendingDown className="w-3 h-3" /> Bearish
    </span>
  )
  return (
    <span className="flex items-center gap-1 text-xs font-semibold text-[var(--text-secondary)] bg-[var(--surface-elevated)] px-2 py-1 rounded-full">
      <Minus className="w-3 h-3" /> Neutral
    </span>
  )
}

export default function AIObservationCard({ observation, loading }: AIObservationProps) {
  if (loading) {
    return (
      <div className="rounded-xl border border-[var(--border)] bg-[var(--surface)] p-5 flex flex-col gap-3">
        <div className="flex items-center gap-2">
          <div className="w-5 h-5 rounded-full border-2 border-[var(--accent)] border-t-transparent animate-spin" />
          <span className="text-sm text-[var(--text-secondary)]">Claude is analysing the chart...</span>
        </div>
        <div className="flex flex-col gap-2">
          <div className="h-3 bg-[var(--surface-elevated)] rounded animate-pulse w-full" />
          <div className="h-3 bg-[var(--surface-elevated)] rounded animate-pulse w-4/5" />
          <div className="h-3 bg-[var(--surface-elevated)] rounded animate-pulse w-3/5" />
        </div>
      </div>
    )
  }

  if (!observation) return null

  return (
    <div className="rounded-xl border border-[var(--border)] bg-[var(--surface)] p-5 flex flex-col gap-4">
      {/* Header */}
      <div className="flex items-center justify-between">
        <span className="text-sm font-semibold text-[var(--text-primary)]">AI Observation</span>
        <BiasTag bias={observation.bias} />
      </div>

      {/* Summary */}
      <p className="text-sm text-[var(--text-secondary)] leading-relaxed">
        {observation.summary}
      </p>

      {/* Reasoning */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
        <div className="rounded-lg bg-[var(--long-dim)] border border-[var(--long)] border-opacity-30 p-3 flex flex-col gap-1">
          <span className="text-xs font-semibold text-[var(--long)]">Long Reasoning</span>
          <p className="text-xs text-[var(--text-secondary)] leading-relaxed">
            {observation.longReasoning}
          </p>
        </div>
        <div className="rounded-lg bg-[var(--short-dim)] border border-[var(--short)] border-opacity-30 p-3 flex flex-col gap-1">
          <span className="text-xs font-semibold text-[var(--short)]">Short Reasoning</span>
          <p className="text-xs text-[var(--text-secondary)] leading-relaxed">
            {observation.shortReasoning}
          </p>
        </div>
      </div>
    </div>
  )
}