"use client"

import Link from "next/link"
import { TrendingUp, TrendingDown, LogOut } from "lucide-react"
import { useAuth } from "@/hooks/useAuth"

const TICKER_PAIRS = [
  { symbol: "EUR/USD", price: "1.0847", change: 0.12 },
  { symbol: "GBP/USD", price: "1.2634", change: -0.08 },
  { symbol: "USD/JPY", price: "149.52", change: 0.24 },
  { symbol: "XAU/USD", price: "2013.83", change: -0.31 },
  { symbol: "AUD/USD", price: "0.6521", change: 0.05 },
  { symbol: "USD/CAD", price: "1.3654", change: -0.14 },
  { symbol: "NZD/USD", price: "0.5987", change: 0.09 },
]

function TickerTape() {
  const items = [...TICKER_PAIRS, ...TICKER_PAIRS]

  return (
    <div className="relative w-full h-7 sm:h-9 overflow-hidden bg-[var(--surface)] border-b border-[var(--border-subtle)]">
      <div className="flex items-center h-full whitespace-nowrap ticker-track w-max">
        {items.map((item, i) => (
          <div key={i} className="flex items-center gap-1.5 sm:gap-2 px-3 sm:px-5 text-[10px] sm:text-xs">
            <span className="font-mono text-[var(--text-secondary)]">{item.symbol}</span>
            <span className="font-mono text-[var(--text-primary)]">{item.price}</span>
            <span
              className={`flex items-center gap-0.5 font-mono ${
                item.change >= 0 ? "text-[var(--long)]" : "text-[var(--short)]"
              }`}
            >
              {item.change >= 0 ? (
                <TrendingUp className="w-2.5 h-2.5 sm:w-3 sm:h-3" />
              ) : (
                <TrendingDown className="w-2.5 h-2.5 sm:w-3 sm:h-3" />
              )}
              {item.change >= 0 ? "+" : ""}{item.change}%
            </span>
          </div>
        ))}
      </div>
    </div>
  )
}

export default function Navbar() {
  const { user, initializing, logout } = useAuth()

  return (
    <div className="fixed top-0 left-0 right-0 z-50">
      <TickerTape />
      <nav className="h-14 sm:h-16 border-b border-[var(--border)] bg-[var(--surface)]/80 backdrop-blur-md px-3 sm:px-6 flex items-center justify-between">
        <Link href="/" className="flex items-center gap-2 sm:gap-2.5 shrink-0">
          <div className="flex items-center justify-center w-7 h-7 sm:w-8 sm:h-8 rounded-lg bg-[var(--accent-dim)] border border-[var(--accent)] border-opacity-20 shrink-0">
            <TrendingUp className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-[var(--accent)]" />
          </div>
          <span className="font-display font-bold text-base sm:text-lg tracking-tight text-[var(--text-primary)]">
            FX <span className="text-[var(--accent)]">Plus</span>
          </span>
        </Link>

        <div className="flex items-center gap-2 sm:gap-3">
          {initializing ? null : user ? (
            <>
              <span className="text-xs sm:text-sm text-[var(--text-secondary)] font-mono hidden sm:inline max-w-[140px] md:max-w-none truncate">
                {user.email}
              </span>
              <button
                onClick={logout}
                className="flex items-center gap-1.5 text-xs sm:text-sm text-[var(--text-secondary)] hover:text-[var(--short)] transition-colors"
              >
                <LogOut className="w-3.5 h-3.5" />
                <span className="hidden xs:inline sm:inline">Sign out</span>
              </button>
            </>
          ) : (
            <>
              <Link href="/login" className="text-xs sm:text-sm text-[var(--text-secondary)] hover:text-[var(--text-primary)] transition-colors">
                Sign in
              </Link>
              <Link
                href="/signup"
                className="text-xs sm:text-sm px-3 sm:px-4 py-1.5 sm:py-2 rounded-lg bg-[var(--accent)] text-[#05070d] font-semibold hover:bg-[var(--accent-hover)] hover:shadow-[0_0_20px_var(--accent-glow)] transition-all whitespace-nowrap"
              >
                Get started
              </Link>
            </>
          )}
        </div>
      </nav>
    </div>
  )
}