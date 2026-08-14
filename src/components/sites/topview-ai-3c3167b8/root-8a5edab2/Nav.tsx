"use client"

import { useState } from "react"
import { ChevronDown, Menu, X } from "lucide-react"

import { cn } from "@/lib/utils"

const menuItems = [
  "Use Cases",
  "AI Tools",
  "Resources",
  "Models",
  "MCP/Skill",
  "API",
  "Pricing",
] as const

export function Nav() {
  const [open, setOpen] = useState(false)

  return (
    <header className="sticky top-0 z-50 border-b border-[hsl(220_14%_20%)] bg-black/80 backdrop-blur-md">
      <nav className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-4 py-3.5 sm:px-6 lg:px-8">
        <a href="#" className="text-xl font-bold tracking-tight text-white">
          Topview
        </a>

        <ul className="hidden items-center gap-1 lg:flex">
          {menuItems.map((item) => (
            <li key={item}>
              <a
                href="#"
                className="rounded-lg px-3 py-2 text-sm text-white/60 transition-colors hover:bg-white/5 hover:text-white"
              >
                {item}
              </a>
            </li>
          ))}
        </ul>

        <div className="hidden items-center gap-1 lg:flex">
          <button
            type="button"
            className="inline-flex items-center gap-1 rounded-lg px-3 py-2 text-sm text-white/60 transition-colors hover:text-white"
          >
            English
            <ChevronDown className="size-4" />
          </button>
          <a
            href="#"
            className="rounded-lg px-3 py-2 text-sm text-white/80 transition-colors hover:text-white"
          >
            Login
          </a>
          <a
            href="#"
            className="ml-1 rounded-lg bg-[hsl(263_70%_58%)] px-4 py-2 text-sm font-medium text-white transition-colors hover:bg-[hsl(263_70%_63%)]"
          >
            Sign Up
          </a>
        </div>

        <button
          type="button"
          onClick={() => setOpen((v) => !v)}
          className="rounded-lg p-2 text-white lg:hidden"
          aria-label="Toggle menu"
        >
          {open ? <X className="size-5" /> : <Menu className="size-5" />}
        </button>
      </nav>

      <div className={cn("border-t border-[hsl(220_14%_20%)] lg:hidden", open ? "block" : "hidden")}>
        <div className="space-y-1 px-4 py-4">
          {menuItems.map((item) => (
            <a
              key={item}
              href="#"
              className="block rounded-lg px-3 py-2 text-sm text-white/70 hover:bg-white/5 hover:text-white"
            >
              {item}
            </a>
          ))}
          <div className="flex items-center gap-2 pt-3">
            <a
              href="#"
              className="flex-1 rounded-lg border border-[hsl(220_14%_20%)] px-3 py-2 text-center text-sm text-white/80"
            >
              Login
            </a>
            <a
              href="#"
              className="flex-1 rounded-lg bg-[hsl(263_70%_58%)] px-3 py-2 text-center text-sm font-medium text-white"
            >
              Sign Up
            </a>
          </div>
        </div>
      </div>
    </header>
  )
}
