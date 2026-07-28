import { AIObservation } from "@/types";
import { TrendingUp, TrendingDown, Pause, Sparkles, Zap } from "lucide-react";

interface AIObservationProps {
  observation: AIObservation | null;
  loading: boolean;
}

function RecommendationBanner({ observation }: { observation: AIObservation }) {
  const { recommendation, confidence } = observation;

  const configMap = {
    long: {
      label: "GO LONG",
      icon: TrendingUp,
      color: "var(--long)",
      dim: "var(--long-dim)",
    },
    short: {
      label: "GO SHORT",
      icon: TrendingDown,
      color: "var(--short)",
      dim: "var(--short-dim)",
    },
    wait: {
      label: "WAIT — NO CLEAR EDGE",
      icon: Pause,
      color: "var(--text-secondary)",
      dim: "var(--surface-elevated)",
    },
  } as const;

  const config = configMap[recommendation] ?? configMap.wait;

  const Icon = config.icon;

  const confidenceBars = { high: 3, medium: 2, low: 1 }[confidence];

  return (
    <div
      className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 p-3 sm:p-4 rounded-xl border"
      style={{
        borderColor: config.color,
        backgroundColor: config.dim,
      }}
    >
      <div className="flex items-center gap-2.5 sm:gap-3 min-w-0">
        <div
          className="flex items-center justify-center w-9 h-9 sm:w-10 sm:h-10 rounded-xl shrink-0"
          style={{
            backgroundColor: config.dim,
            border: `1px solid ${config.color}40`,
          }}
        >
          <Icon className="w-4 h-4 sm:w-5 sm:h-5" style={{ color: config.color }} />
        </div>
        <div className="min-w-0">
          <p
            className="text-xs sm:text-sm font-display font-bold tracking-wide truncate"
            style={{ color: config.color }}
          >
            {config.label}
          </p>
          <p className="text-[10px] sm:text-xs text-[var(--text-muted)] font-mono">
            AI recommendation
          </p>
        </div>
      </div>

      <div className="flex flex-row sm:flex-col items-center sm:items-end justify-between sm:justify-start gap-2 sm:gap-1 pl-[46px] sm:pl-0">
        <span className="text-[10px] sm:text-xs text-[var(--text-muted)] font-mono uppercase">
          {confidence} confidence
        </span>
        <div className="flex gap-1">
          {[1, 2, 3].map((i) => (
            <span
              key={i}
              className="w-3.5 h-1.5 sm:w-4 sm:h-1.5 rounded-full"
              style={{
                backgroundColor:
                  i <= confidenceBars ? config.color : "var(--border)",
              }}
            />
          ))}
        </div>
      </div>
    </div>
  );
}

function BiasTag({ bias }: { bias: AIObservation["bias"] }) {
  if (bias === "bullish")
    return (
      <span className="flex items-center gap-1 text-[10px] sm:text-xs font-mono font-semibold text-[var(--long)] bg-[var(--long-dim)] border border-[var(--long)] border-opacity-20 px-2 sm:px-2.5 py-0.5 sm:py-1 rounded-full whitespace-nowrap">
        <TrendingUp className="w-3 h-3" /> BULLISH
      </span>
    );
  if (bias === "bearish")
    return (
      <span className="flex items-center gap-1 text-[10px] sm:text-xs font-mono font-semibold text-[var(--short)] bg-[var(--short-dim)] border border-[var(--short)] border-opacity-20 px-2 sm:px-2.5 py-0.5 sm:py-1 rounded-full whitespace-nowrap">
        <TrendingDown className="w-3 h-3" /> BEARISH
      </span>
    );
  return (
    <span className="flex items-center gap-1 text-[10px] sm:text-xs font-mono font-semibold text-[var(--text-secondary)] bg-[var(--surface-elevated)] border border-[var(--border)] px-2 sm:px-2.5 py-0.5 sm:py-1 rounded-full whitespace-nowrap">
      <Pause className="w-3 h-3" /> NEUTRAL
    </span>
  );
}

export default function AIObservationCard({
  observation,
  loading,
}: AIObservationProps) {
  if (loading) {
    return (
      <div
        className="rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-4 sm:p-6 flex flex-col gap-3 sm:gap-4 animate-in"
        style={{ animationDelay: "0.2s" }}
      >
        <div className="flex items-center gap-2.5">
          <div className="flex items-center justify-center w-8 h-8 rounded-lg bg-[var(--accent-dim)] border border-[var(--accent)] border-opacity-20">
            <Zap className="w-4 h-4 text-[var(--accent)] animate-pulse" />
          </div>
          <span className="text-xs sm:text-sm text-[var(--text-secondary)] font-mono">
            Deciding on a call...
          </span>
        </div>
        <div className="h-16 skeleton rounded-xl w-full" />
        <div className="flex flex-col gap-2.5">
          <div className="h-3 skeleton rounded-full w-full" />
          <div className="h-3 skeleton rounded-full w-4/5" />
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          <div className="h-16 skeleton rounded-xl" />
          <div className="h-16 skeleton rounded-xl" />
        </div>
      </div>
    );
  }

  if (!observation) return null;

  return (
    <div
      className="rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-4 sm:p-6 flex flex-col gap-4 sm:gap-5 animate-in"
      style={{ animationDelay: "0.2s" }}
    >
      {/* Header */}
      <div className="flex items-center justify-between gap-2">
        <div className="flex items-center gap-2 sm:gap-2.5 min-w-0">
          <div className="flex items-center justify-center w-7 h-7 sm:w-8 sm:h-8 rounded-lg bg-[var(--accent-dim)] border border-[var(--accent)] border-opacity-20 shrink-0">
            <Sparkles className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-[var(--accent)]" />
          </div>
          <span className="text-xs sm:text-sm font-display font-semibold text-[var(--text-primary)] truncate">
            AI Observation
          </span>
        </div>
        <BiasTag bias={observation.bias} />
      </div>

      {/* THE CALL — headline element */}
      <RecommendationBanner observation={observation} />

      {/* Summary */}
      <p className="text-xs sm:text-sm text-[var(--text-secondary)] leading-relaxed">
        {observation.summary}
      </p>

      {/* Reasoning */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
        <div className="rounded-xl bg-[var(--long-dim)] border border-[var(--long)] border-opacity-20 p-3 sm:p-4 flex flex-col gap-1.5">
          <span className="text-[10px] sm:text-xs font-mono font-semibold text-[var(--long)] uppercase tracking-wide">
            Long Case
          </span>
          <p className="text-xs text-[var(--text-secondary)] leading-relaxed">
            {observation.longReasoning}
          </p>
        </div>
        <div className="rounded-xl bg-[var(--short-dim)] border border-[var(--short)] border-opacity-20 p-3 sm:p-4 flex flex-col gap-1.5">
          <span className="text-[10px] sm:text-xs font-mono font-semibold text-[var(--short)] uppercase tracking-wide">
            Short Case
          </span>
          <p className="text-xs text-[var(--text-secondary)] leading-relaxed">
            {observation.shortReasoning}
          </p>
        </div>
      </div>

      <p className="text-[10px] text-[var(--text-muted)] text-center font-mono px-2">
        AI-generated analysis, not financial advice. Always do your own
        research.
      </p>
    </div>
  );
}