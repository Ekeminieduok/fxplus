"use client"

import { useEffect, useState } from "react"
import { Star, X, Loader2 } from "lucide-react"
import { useAuth } from "@/hooks/useAuth"
import { getWatchlist, removeFromWatchlist } from "@/services/watchlist"
import { WatchlistItem } from "@/types"

interface WatchlistSidebarProps {
  onSelectPair: (symbol: string) => void
  refreshKey: number
}

export default function WatchlistSidebar({ onSelectPair, refreshKey }: WatchlistSidebarProps) {
  const { user, initializing } = useAuth()
  const [items, setItems] = useState<WatchlistItem[]>([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    if (!user) {
      setItems([])
      setLoading(false)
      return
    }
    setLoading(true)
    getWatchlist(user.uid)
      .then(setItems)
      .finally(() => setLoading(false))
  }, [user, refreshKey])

  async function handleRemove(id: string, e: React.MouseEvent) {
    e.stopPropagation()
    await removeFromWatchlist(id)
    setItems((prev) => prev.filter((i) => i.id !== id))
  }

  if (initializing) return null

  return (
    <div className="w-full lg:w-64 shrink-0 rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-3 sm:p-4 flex flex-col gap-2.5 sm:gap-3 h-fit animate-in">
      <div className="flex items-center gap-2 px-1">
        <Star className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-[var(--accent)]" />
        <span className="text-xs sm:text-sm font-display font-semibold text-[var(--text-primary)]">Watchlist</span>
      </div>

      {!user ? (
        <p className="text-xs text-[var(--text-muted)] px-1 leading-relaxed">
          Sign in to save pairs and build your watchlist.
        </p>
      ) : loading ? (
        <div className="flex items-center justify-center py-6 sm:py-8">
          <Loader2 className="w-4 h-4 animate-spin text-[var(--text-muted)]" />
        </div>
      ) : items.length === 0 ? (
        <p className="text-xs text-[var(--text-muted)] px-1 leading-relaxed">
          No pairs saved yet. Analyse a pair and tap the star to add it here.
        </p>
      ) : (
        <div className="flex flex-col gap-1 max-h-64 lg:max-h-none overflow-y-auto">
          {items.map((item) => (
            <button
              key={item.id}
              onClick={() => onSelectPair(item.symbol)}
              className="group flex items-center justify-between px-2.5 sm:px-3 py-2 sm:py-2.5 rounded-xl hover:bg-[var(--surface-elevated)] transition-colors text-left"
            >
              <span className="text-xs sm:text-sm font-mono text-[var(--text-primary)]">{item.symbol}</span>
              <X
                className="w-3.5 h-3.5 text-[var(--text-muted)] opacity-60 sm:opacity-0 sm:group-hover:opacity-100 hover:text-[var(--short)] transition-all shrink-0"
                onClick={(e) => handleRemove(item.id, e)}
              />
            </button>
          ))}
        </div>
      )}
    </div>
  )
}