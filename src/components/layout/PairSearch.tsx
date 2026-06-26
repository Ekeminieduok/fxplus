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
          "flex items-center gap-3 px-4 py-3 rounded-xl border bg-[var(--surface-elevated)] transition-colors",
          error ? "border-[var(--short)]" : "border-[var(--border)] focus-within:border-[var(--accent)]"
        )}
      >
        <Search className="w-4 h-4 text-[var(--text-muted)] shrink-0" />
        <input
          type="text"
          value={input}
          onChange={(e) => {
            setInput(e.target.value)
            setError("")
          }}
          onKeyDown={handleKeyDown}
          placeholder="Enter a pair e.g. EUR/USD"
          className="flex-1 bg-transparent text-[var(--text-primary)] placeholder:text-[var(--text-muted)] text-sm outline-none"
        />
        <button
          onClick={handleSearch}
          disabled={loading || !input.trim()}
          className="flex items-center gap-2 px-4 py-1.5 rounded-lg bg-[var(--accent)] text-[#0a0e1a] text-sm font-semibold hover:bg-[var(--accent-hover)] disabled:opacity-50 disabled:cursor-not-allowed transition-colors shrink-0"
        >
          {loading ? (
            <Loader2 className="w-3.5 h-3.5 animate-spin" />
          ) : (
            "Analyse"
          )}
        </button>
      </div>

      {error && (
        <p className="text-xs text-[var(--short)] px-1">{error}</p>
      )}
    </div>
  )
}