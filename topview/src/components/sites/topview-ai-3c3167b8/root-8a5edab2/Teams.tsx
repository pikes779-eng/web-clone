import { CreditCard, FolderOpen, Users } from "lucide-react";

import { Reveal } from "@/components/motion/Reveal";

const features = [
  {
    title: "Collaborate on Video Projects",
    description:
      "Share scripts, scenes, and drafts in one place so creators can review and iterate together.",
    Icon: Users,
  },
  {
    title: "Manage Team Credits",
    description:
      "Admins control budgets and distribute generation credits across every member of the team.",
    Icon: CreditCard,
  },
  {
    title: "Organize Every Generated Asset",
    description:
      "Keep videos, images, voices, and source materials neatly stored and easy to reuse.",
    Icon: FolderOpen,
  },
] as const;

export function Teams() {
  return (
    <section className="px-4 py-16 sm:px-6 md:py-24 lg:px-8">
      <div className="mx-auto max-w-7xl">
        <Reveal>
          <div className="mx-auto max-w-2xl text-center">
            <span className="inline-flex items-center rounded-full border border-[hsl(263_70%_58%)]/40 bg-[hsl(263_70%_58%)]/10 px-3 py-1 text-xs font-medium text-[hsl(263_70%_58%)]">
              Topview for Teams
            </span>
            <h2 className="mt-4 text-3xl font-bold tracking-tight text-white sm:text-4xl">
              Share Projects, Credits, and Assets Across the Team
            </h2>
            <p className="mt-4 text-base text-white/60">
              Give creators one place for team video collaboration while admins
              control credits and keep production materials organized.
            </p>
          </div>
        </Reveal>

        <div className="mt-12 grid grid-cols-1 gap-4 md:grid-cols-3">
          {features.map(({ title, description, Icon }, index) => (
            <Reveal key={title} delay={index * 100} className="h-full">
              <div className="group h-full rounded-2xl border border-[hsl(220_14%_20%)] bg-[hsl(0_0%_8%)] p-6 transition-all duration-300 hover:-translate-y-1 hover:border-[hsl(263_70%_58%)]/50 hover:shadow-[0_24px_60px_-28px_rgba(147,108,250,0.5)]">
                <div className="flex size-11 items-center justify-center rounded-xl bg-[hsl(263_70%_58%)]/15 text-[hsl(263_70%_58%)] transition-transform duration-300 group-hover:scale-110">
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
