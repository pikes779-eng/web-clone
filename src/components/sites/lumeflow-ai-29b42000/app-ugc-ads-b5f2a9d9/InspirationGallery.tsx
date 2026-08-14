"use client"

import { useState } from "react"
import { Play as PlayIcon } from "lucide-react"
import { cn } from "@/lib/utils"

type Tab = "history" | "inspiration"

type InspirationItem = {
  id: number
  label: string
}

const inspirationItems: InspirationItem[] = [
  { id: 1, label: "UGC Video" },
  { id: 2, label: "UGC Video" },
  { id: 3, label: "UGC Video" },
  { id: 4, label: "UGC Video" },
  { id: 5, label: "UGC Video" },
  { id: 6, label: "UGC Video" },
]

export function InspirationGallery() {
  const [activeTab, setActiveTab] = useState<Tab>("inspiration")

  return (
    <section className="flex min-w-0 flex-1 flex-col gap-4">
      <div className="flex items-center gap-2">
        <button
          type="button"
          onClick={() => setActiveTab("history")}
          className={cn(
            "rounded-lg px-3.5 py-1.5 text-sm font-medium transition-colors",
            activeTab === "history"
              ? "bg-[hsl(0_0%_14%)] text-white"
              : "text-[hsl(0_0%_60%)] hover:text-white",
          )}
        >
          History
        </button>
        <button
          type="button"
          onClick={() => setActiveTab("inspiration")}
          className={cn(
            "rounded-lg px-3.5 py-1.5 text-sm font-medium transition-colors",
            activeTab === "inspiration"
              ? "bg-[hsl(0_0%_14%)] text-white"
              : "text-[hsl(0_0%_60%)] hover:text-white",
          )}
        >
          Inspiration
        </button>
      </div>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        {inspirationItems.map((item) => (
          <div
            key={item.id}
            className="relative aspect-video overflow-hidden rounded-xl border border-[hsl(0_0%_16%)]"
          >
            <div className="absolute inset-0 bg-gradient-to-br from-zinc-900 to-black" />
            <div className="absolute inset-0 flex items-center justify-center">
              <span className="flex size-12 items-center justify-center rounded-full bg-black/50 backdrop-blur transition-transform hover:scale-110">
                <PlayIcon className="size-5 text-white" />
              </span>
            </div>
            <span className="absolute bottom-3 left-3 rounded-full bg-black/50 px-2.5 py-1 text-xs font-medium text-white backdrop-blur">
              {item.label}
            </span>
            <button
              type="button"
              className="absolute right-3 top-3 rounded-full border border-[hsl(0_0%_30%)] bg-black/40 px-2.5 py-1 text-xs font-medium text-white backdrop-blur transition-colors hover:border-[hsl(150_60%_45%)] hover:bg-[hsl(150_60%_45%)]"
            >
              try this
            </button>
          </div>
        ))}
      </div>
    </section>
  )
}
