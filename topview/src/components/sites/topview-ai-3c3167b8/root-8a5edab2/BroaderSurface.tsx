import { Check } from "lucide-react";

import { Reveal } from "@/components/motion/Reveal";

const points = [
  {
    title: "Agent workspace",
    description:
      "Plan scenes, pick models, and keep every shot editable in one canvas.",
  },
  {
    title: "Major creation modes",
    description:
      "Films, short dramas, UGC ads, and product marketing videos.",
  },
  {
    title: "Languages",
    description:
      "Generate and localize content in dozens of languages and voices.",
  },
  {
    title: "Team production surface",
    description: "Shared projects, credits, and assets for modern creative teams.",
  },
] as const;

export function BroaderSurface() {
  return (
    <section className="px-4 py-16 sm:px-6 md:py-24 lg:px-8">
      <div className="mx-auto max-w-7xl">
        <Reveal>
          <div className="mx-auto max-w-2xl text-center">
            <h2 className="text-3xl font-bold tracking-tight text-white sm:text-4xl">
              A Broader Production Surface for Modern Creative Teams
            </h2>
          </div>
        </Reveal>

        <div className="mt-12 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {points.map(({ title, description }, index) => (
            <Reveal key={title} delay={index * 100} className="h-full">
              <div className="group h-full rounded-2xl border border-[hsl(220_14%_20%)] bg-[hsl(0_0%_8%)] p-6 transition-all duration-300 hover:-translate-y-1 hover:border-[hsl(263_70%_58%)]/50 hover:shadow-[0_24px_60px_-28px_rgba(147,108,250,0.5)]">
                <div className="flex size-6 items-center justify-center rounded-full bg-[hsl(263_70%_58%)]/20 text-[hsl(263_70%_58%)] transition-transform duration-300 group-hover:scale-110">
                  <Check className="size-3.5" />
                </div>
                <h3 className="mt-4 text-base font-semibold text-white">{title}</h3>
                <p className="mt-2 text-sm text-white/60">{description}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
