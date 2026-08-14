"use client"

import { useState } from "react"
import { Clapperboard, Play as PlayIcon } from "lucide-react"
import { cn } from "@/lib/utils"

type Tab = "history" | "inspiration"

type InspirationItem = {
  id: number
  label: string
  from: string
  to: string
}

const inspirationItems: InspirationItem[] = [
  { id: 1, label: "UGC Video", from: "from-[#1f2937]", to: "to-[#0a0a0a]" },
  { id: 2, label: "Product Demo", from: "from-[#2a1f3d]", to: "to-[#0a0a0a]" },
  { id: 3, label: "Unboxing", from: "from-[#1f3d2a]", to: "to-[#0a0a0a]" },
  { id: 4, label: "Talking Head", from: "from-[#3d1f2a]", to: "to-[#0a0a0a]" },
  { id: 5, label: "Review", from: "from-[#1f2a3d]", to: "to-[#0a0a0a]" },
  { id: 6, label: "Story", from: "from-[#3d3a1f]", to: "to-[#0a0a0a]" },
]

export function InspirationGallery() {
  const [activeTab, setActiveTab] = useState<Tab>("inspiration")

  return (
    <section className="flex min-w-0 flex-1 flex-col gap-4">
      <div className="flex items-center gap-2">
        {(["history", "inspiration"] as const).map((tab) => (
          <button
            key={tab}
            type="button"
            onClick={() => setActiveTab(tab)}
            className={cn(
              "relative rounded-lg px-3.5 py-1.5 text-sm font-medium transition-colors duration-200",
              activeTab === tab
                ? "bg-[hsl(0_0%_14%)] text-white"
                : "text-[hsl(0_0%_60%)] hover:text-white",
            )}
          >
            {tab === "history" ? "History" : "Inspiration"}
          </button>
        ))}
      </div>

      {/* Animated content keyed by active tab so it re-enters on switch */}
      <div key={activeTab} className="animate-[fade-slide-in_0.35s_ease-out]">
        {activeTab === "history" ? (
          <div className="flex min-h-[420px] flex-col items-center justify-center gap-3 rounded-xl border border-dashed border-[hsl(0_0%_16%)] bg-[hsl(0_0%_4%)] p-10 text-center">
            <span className="flex size-14 items-center justify-center rounded-full bg-[hsl(0_0%_10%)] text-[hsl(0_0%_40%)]">
              <Clapperboard className="size-6" />
            </span>
            <p className="text-base font-medium text-white">No generations yet</p>
            <p className="max-w-xs text-sm text-[hsl(0_0%_50%)]">
              Your generated UGC ads will appear here. Pick a model, upload your
              product, and create your first video.
            </p>
          </div>
        ) : (
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            {inspirationItems.map((item) => (
              <div
                key={item.id}
                className="group relative aspect-video overflow-hidden rounded-xl border border-[hsl(0_0%_16%)] transition-all duration-300 hover:border-[hsl(0_0%_28%)] hover:-translate-y-1 hover:shadow-[0_24px_50px_-24px_rgba(0,0,0,0.9)]"
              >
                <div
                  className={cn(
                    "absolute inset-0 bg-gradient-to-br transition-transform duration-500 group-hover:scale-105",
                    item.from,
                    item.to,
                  )}
                />
                <div className="absolute inset-0 bg-black/0 transition-colors duration-300 group-hover:bg-black/20" />

                <div className="absolute inset-0 flex items-center justify-center">
                  <span className="flex size-12 items-center justify-center rounded-full bg-black/50 backdrop-blur transition-all duration-300 group-hover:scale-110 group-hover:bg-[hsl(150_60%_45%)]">
                    <PlayIcon className="size-5 translate-x-px text-white" />
                  </span>
                </div>

                <span className="absolute bottom-3 left-3 rounded-full bg-black/50 px-2.5 py-1 text-xs font-medium text-white backdrop-blur">
                  {item.label}
                </span>

                <button
                  type="button"
                  className="absolute right-3 top-3 rounded-full border border-[hsl(0_0%_30%)] bg-black/40 px-2.5 py-1 text-xs font-medium text-white opacity-0 backdrop-blur transition-all duration-300 hover:border-[hsl(150_60%_45%)] hover:bg-[hsl(150_60%_45%)] group-hover:opacity-100"
                >
                  try this
                </button>
              </div>
            ))}
          </div>
        )}
      </div>
    </section>
  )
}
