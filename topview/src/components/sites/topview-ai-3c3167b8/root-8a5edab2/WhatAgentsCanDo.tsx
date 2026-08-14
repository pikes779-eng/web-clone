import { Clapperboard, Film, Mic, MonitorPlay, Play, Video } from "lucide-react";

import { Reveal } from "@/components/motion/Reveal";

const cards = [
  { title: "Product Ad Video", Icon: Play },
  { title: "UGC-Style Ad", Icon: Film },
  { title: "Short Drama", Icon: Clapperboard },
  { title: "Cinematic Trailer", Icon: Video },
  { title: "Social Media Reel", Icon: MonitorPlay },
  { title: "Talking-Head Explainer", Icon: Mic },
] as const;

export function WhatAgentsCanDo() {
  return (
    <section className="px-4 py-16 sm:px-6 md:py-24 lg:px-8">
      <div className="mx-auto max-w-7xl">
        <Reveal>
          <h2 className="text-center text-3xl font-bold tracking-tight text-white sm:text-4xl">
            What agents can do for you
          </h2>
        </Reveal>

        <div className="mt-10 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {cards.map(({ title, Icon }, index) => (
            <Reveal key={title} delay={index * 80} className="h-full">
              <div className="group relative h-full cursor-pointer overflow-hidden rounded-2xl border border-[hsl(220_14%_20%)] bg-[hsl(0_0%_8%)] transition-all duration-300 hover:-translate-y-1 hover:border-[hsl(263_70%_58%)]/60 hover:shadow-[0_20px_50px_-20px_rgba(147,108,250,0.5)]">
                <div className="flex aspect-video items-center justify-center bg-gradient-to-br from-zinc-900 to-black">
                  <div className="flex size-14 items-center justify-center rounded-full bg-white/10 backdrop-blur-sm transition-transform duration-300 group-hover:scale-110">
                    <Icon className="size-6 text-white" />
                  </div>
                </div>
                {/* hover overlay */}
                <div className="pointer-events-none absolute inset-0 z-10 bg-black opacity-0 transition-opacity duration-300 group-hover:opacity-40" />
                <div className="absolute inset-x-0 top-[calc(50%-1.5rem)] z-20 flex items-center justify-center">
                  <span className="flex size-11 scale-75 items-center justify-center rounded-full bg-white text-black opacity-0 transition-all duration-300 group-hover:scale-100 group-hover:opacity-100">
                    <Play className="size-5 translate-x-px fill-black" />
                  </span>
                </div>
                <div className="relative flex items-center justify-between px-4 py-3">
                  <span className="text-sm font-medium text-white">{title}</span>
                  <Play className="size-4 text-white/40 transition-colors duration-200 group-hover:text-white" />
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
