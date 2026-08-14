import { Clapperboard, Film, Mic, MonitorPlay, Play, Video } from "lucide-react"

const cards = [
  { title: "Product Ad Video", Icon: Play },
  { title: "UGC-Style Ad", Icon: Film },
  { title: "Short Drama", Icon: Clapperboard },
  { title: "Cinematic Trailer", Icon: Video },
  { title: "Social Media Reel", Icon: MonitorPlay },
  { title: "Talking-Head Explainer", Icon: Mic },
] as const

export function WhatAgentsCanDo() {
  return (
    <section className="px-4 py-16 sm:px-6 md:py-24 lg:px-8">
      <div className="mx-auto max-w-7xl">
        <h2 className="text-center text-3xl font-bold tracking-tight text-white sm:text-4xl">
          What agents can do for you
        </h2>

        <div className="mt-10 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {cards.map(({ title, Icon }) => (
            <div
              key={title}
              className="group relative overflow-hidden rounded-2xl border border-[hsl(220_14%_20%)] bg-[hsl(0_0%_8%)] transition-colors hover:border-[hsl(220_14%_35%)]"
            >
              <div className="flex aspect-video items-center justify-center bg-gradient-to-br from-zinc-900 to-black">
                <div className="flex size-14 items-center justify-center rounded-full bg-white/10 backdrop-blur-sm transition-transform group-hover:scale-110">
                  <Icon className="size-6 text-white" />
                </div>
              </div>
              <div className="flex items-center justify-between px-4 py-3">
                <span className="text-sm font-medium text-white">{title}</span>
                <Play className="size-4 text-white/40" />
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
