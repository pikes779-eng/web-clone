import { Clapperboard, Film, MonitorPlay, Smartphone } from "lucide-react";

import { Reveal } from "@/components/motion/Reveal";

const ways = [
  {
    title: "AI Film and Cinematic Video Production",
    description:
      "Direct full narrative films with AI-planned scenes, camera motion, and cinematic lighting.",
    Icon: Film,
  },
  {
    title: "AI Short Drama and Micro-Drama Creation",
    description:
      "Produce episodic short dramas from scripts with consistent characters and dialogue.",
    Icon: Clapperboard,
  },
  {
    title: "Reference Video Recreation",
    description:
      "Recreate the style, pacing, and shot structure of an existing reference video.",
    Icon: MonitorPlay,
  },
  {
    title: "UGC-Style Ads",
    description:
      "Generate authentic user-generated-style ads that feel native to social feeds.",
    Icon: Smartphone,
  },
] as const;

export function SixWays() {
  return (
    <section className="px-4 py-16 sm:px-6 md:py-24 lg:px-8">
      <div className="mx-auto max-w-7xl">
        <Reveal>
          <h2 className="mx-auto max-w-3xl text-center text-3xl font-bold tracking-tight text-white sm:text-4xl">
            Six Ways to Create Films, Short Dramas, and Ads with AI
          </h2>
        </Reveal>

        <div className="mt-12 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {ways.map(({ title, description, Icon }, index) => (
            <Reveal key={title} delay={index * 100} className="h-full">
              <div className="group h-full rounded-2xl border border-[hsl(220_14%_20%)] bg-[hsl(0_0%_8%)] p-6 transition-all duration-300 hover:-translate-y-1 hover:border-[hsl(220_14%_35%)] hover:shadow-[0_24px_60px_-30px_rgba(0,0,0,0.8)]">
                <div className="flex size-11 items-center justify-center rounded-xl bg-gradient-to-br from-[hsl(263_70%_58%)]/30 to-[hsl(190_95%_50%)]/20 text-white transition-transform duration-300 group-hover:scale-110">
                  <Icon className="size-5" />
                </div>
                <h3 className="mt-4 text-base font-semibold leading-snug text-white">
                  {title}
                </h3>
                <p className="mt-2 text-sm text-white/60">{description}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
