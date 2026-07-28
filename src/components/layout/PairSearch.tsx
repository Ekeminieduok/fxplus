"use client"

import { useState } from "react"
import { Search, Loader2 } from "lucide-react"
import { validatePair } from "@/services/twelvedata"
import { cn } from "@/lib/utils"

interface PairSearchProps {
  onValidPair: (symbol: string) => void
}

export default function PairSearch({ onValidPair }: PairSearchProps) {
  const [input, setInput] = useState("")
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState("")

  async function handleSearch() {
    const symbol = input.trim().toUpperCase()
    if (!symbol) return

    setLoading(true)
    setError("")

    try {
      const isValid = await validatePair(symbol)
      if (isValid) {
        onValidPair(symbol)
      } else {
        setError(`"${symbol}" is not a valid forex pair`)
      }
    } catch (err) {
      setError("Something went wrong. Check your connection and try again.")
    } finally {
      setLoading(false)
    }
  }

  function handleKeyDown(e: React.KeyboardEvent) {
    if (e.key === "Enter") handleSearch()
  }

  return (
    <div className="w-full max-w-xl mx-auto flex flex-col gap-2">
      <div
        className={cn(
          "group flex items-center gap-2 sm:gap-3 px-3 sm:px-5 py-3 sm:py-4 rounded-2xl border-2 bg-[var(--surface)] transition-all duration-300",
          error
            ? "border-[var(--short)]"
            : "border-[var(--border)] focus-within:border-[var(--accent)] focus-within:shadow-[0_0_0_4px_var(--accent-dim)]"
        )}
      >
        <Search className="w-4 h-4 sm:w-5 sm:h-5 text-[var(--text-muted)] shrink-0 group-focus-within:text-[var(--accent)] transition-colors" />
        <input
          type="text"
          value={input}
          onChange={(e) => {
            setInput(e.target.value)
            setError("")
          }}
          onKeyDown={handleKeyDown}
          placeholder="EUR/USD, GBP/JPY, XAU/USD..."
          className="flex-1 min-w-0 bg-transparent text-[var(--text-primary)] placeholder:text-[var(--text-muted)] text-sm sm:text-base font-mono outline-none"
        />
        <button
          onClick={handleSearch}
          disabled={loading || !input.trim()}
          className="flex items-center gap-2 px-3 sm:px-5 py-2 sm:py-2.5 rounded-xl bg-[var(--accent)] text-[#05070d] text-xs sm:text-sm font-bold hover:bg-[var(--accent-hover)] hover:shadow-[0_0_20px_var(--accent-glow)] disabled:opacity-40 disabled:cursor-not-allowed disabled:hover:shadow-none transition-all shrink-0"
        >
          {loading ? (
            <Loader2 className="w-4 h-4 animate-spin" />
          ) : (
            "Analyse"
          )}
        </button>
      </div>

      {error && (
        <p className="text-xs text-[var(--short)] px-1 font-mono animate-in">{error}</p>
      )}
    </div>
  )
}