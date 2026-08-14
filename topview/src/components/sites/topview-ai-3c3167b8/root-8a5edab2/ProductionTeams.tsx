import { Gauge, TrendingUp, Wallet } from "lucide-react";

import { Reveal } from "@/components/motion/Reveal";

const metrics = [
  {
    value: "3x",
    label: "Revenue growth in AI video production services",
    Icon: TrendingUp,
  },
  {
    value: "-60%",
    label: "Labor and production cost reduction",
    Icon: Wallet,
  },
  {
    value: "5x",
    label: "Faster turnaround on every video campaign",
    Icon: Gauge,
  },
] as const;

export function ProductionTeams() {
  return (
    <section className="px-4 py-16 sm:px-6 md:py-24 lg:px-8">
      <div className="mx-auto max-w-7xl">
        <Reveal>
          <h2 className="mx-auto max-w-3xl text-center text-3xl font-bold tracking-tight text-white sm:text-4xl">
            Production Teams Already Use Topview to Scale Output
          </h2>
        </Reveal>

        <div className="mt-12 grid grid-cols-1 gap-6 lg:grid-cols-2">
          <Reveal className="h-full">
            <figure className="group flex h-full flex-col rounded-2xl border border-[hsl(220_14%_20%)] bg-[hsl(0_0%_8%)] p-8 transition-all duration-300 hover:border-[hsl(220_14%_35%)]">
              <blockquote className="text-lg leading-relaxed text-white/80">
                &ldquo;Topview let us produce dozens of marketing videos a week
                with a fraction of the team we used before. It changed how our
                whole studio operates.&rdquo;
              </blockquote>
              <figcaption className="mt-6 flex items-center gap-4">
                <div className="flex size-12 items-center justify-center rounded-full bg-gradient-to-br from-[hsl(263_70%_58%)] to-[hsl(190_95%_50%)] text-lg font-semibold text-white transition-transform duration-300 group-hover:scale-110">
                  LM
                </div>
                <div>
                  <div className="text-sm font-semibold text-white">Long Ma</div>
                  <div className="text-sm text-white/60">
                    CEO, Shopnow Technology JSC
                  </div>
                </div>
              </figcaption>
            </figure>
          </Reveal>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-3 lg:grid-cols-1">
            {metrics.map(({ value, label, Icon }, index) => (
              <Reveal key={label} delay={index * 100} className="h-full">
                <div className="group flex h-full items-center gap-4 rounded-2xl border border-[hsl(220_14%_20%)] bg-[hsl(0_0%_8%)] p-6 transition-all duration-300 hover:-translate-y-0.5 hover:border-[hsl(263_70%_58%)]/50 hover:shadow-[0_20px_50px_-24px_rgba(147,108,250,0.5)]">
                  <div className="flex size-11 shrink-0 items-center justify-center rounded-xl bg-[hsl(263_70%_58%)]/15 text-[hsl(263_70%_58%)] transition-transform duration-300 group-hover:scale-110">
                    <Icon className="size-5" />
                  </div>
                  <div>
                    <div className="text-2xl font-bold text-white">{value}</div>
                    <div className="text-sm text-white/60">{label}</div>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
