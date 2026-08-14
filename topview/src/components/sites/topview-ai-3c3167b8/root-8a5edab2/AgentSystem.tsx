import { Clapperboard, Lightbulb, RefreshCw, Workflow } from "lucide-react";

import { Reveal } from "@/components/motion/Reveal";

const steps = [
  {
    step: "01",
    title: "Creative Input",
    description: "Start from a prompt, script, product URL, or reference video.",
    Icon: Lightbulb,
  },
  {
    step: "02",
    title: "Reference Video Recreation",
    description: "Match the look, pacing, and framing of any reference.",
    Icon: RefreshCw,
  },
  {
    step: "03",
    title: "Image + Video Workflow",
    description: "Generate stills, then bring them to life as motion.",
    Icon: Workflow,
  },
  {
    step: "04",
    title: "Narrative Production",
    description: "Assemble scenes, voice, and dialogue into a finished story.",
    Icon: Clapperboard,
  },
] as const;

export function AgentSystem() {
  return (
    <section className="px-4 py-16 sm:px-6 md:py-24 lg:px-8">
      <div className="mx-auto max-w-7xl">
        <Reveal>
          <h2 className="mx-auto max-w-3xl text-center text-3xl font-bold tracking-tight text-white sm:text-4xl">
            From Single-Purpose Generators to an Agent Production System
          </h2>
        </Reveal>

        <div className="mt-12 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {steps.map(({ step, title, description, Icon }, index) => (
            <Reveal key={step} delay={index * 100} className="h-full">
              <div className="group h-full rounded-2xl border border-[hsl(220_14%_20%)] bg-[hsl(0_0%_8%)] p-6 transition-all duration-300 hover:-translate-y-1 hover:border-[hsl(263_70%_58%)]/50 hover:shadow-[0_24px_60px_-28px_rgba(147,108,250,0.5)]">
                <span className="text-sm font-semibold text-[hsl(263_70%_58%)]">
                  {step}
                </span>
                <div className="mt-3 flex size-11 items-center justify-center rounded-xl bg-white/5 text-white transition-transform duration-300 group-hover:scale-110">
                  <Icon className="size-5" />
                </div>
                <h3 className="mt-4 text-lg font-semibold text-white">{title}</h3>
                <p className="mt-2 text-sm text-white/60">{description}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
