"use client"

import { TopBar } from "./TopBar"
import { ControlPanel } from "./ControlPanel"
import { InspirationGallery } from "./InspirationGallery"

export function EditorPage() {
  return (
    <div className="min-h-screen bg-[hsl(0_0%_2%)] font-[family-name:var(--font-albert-sans)] text-white">
      <TopBar />
      <div className="flex flex-col gap-6 p-4 md:flex-row md:p-6">
        <div className="animate-[fade-slide-in_0.4s_ease-out] md:w-[460px] md:shrink-0">
          <ControlPanel />
        </div>
        <div className="animate-[fade-slide-in_0.4s_ease-out] [animation-delay:120ms] min-w-0 flex-1">
          <InspirationGallery />
        </div>
      </div>
    </div>
  )
}
