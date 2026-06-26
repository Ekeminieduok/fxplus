"use client"

import { TrendingUp } from "lucide-react"

export default function Navbar() {
  return (
    <nav className="fixed top-0 left-0 right-0 z-50 h-16 border-b border-[var(--border)] bg-[var(--surface)] px-6 flex items-center justify-between">
      {/* Logo */}
      <div className="flex items-center gap-2">
        <div className="flex items-center justify-center w-8 h-8 rounded-lg bg-[var(--accent-dim)]">
          <TrendingUp className="w-4 h-4 text-[var(--accent)]" />
        </div>
        <span className="font-bold text-lg tracking-tight text-[var(--text-primary)]">
          FX <span className="text-[var(--accent)]">Plus</span>
        </span>
      </div>

      {/* Right side — auth buttons placeholder for now */}
      <div className="flex items-center gap-3">
        <button className="text-sm text-[var(--text-secondary)] hover:text-[var(--text-primary)] transition-colors">
          Sign in
        </button>
        <button className="text-sm px-4 py-2 rounded-lg bg-[var(--accent)] text-[#0a0e1a] font-semibold hover:bg-[var(--accent-hover)] transition-colors">
          Get started
        </button>
      </div>
    </nav>
  )
}