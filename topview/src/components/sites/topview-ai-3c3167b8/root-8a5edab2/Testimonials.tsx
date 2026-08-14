import { Reveal } from "@/components/motion/Reveal";

const testimonials = [
  {
    quote:
      "Topview is the fastest way we've found to turn a brief into a finished video ad.",
    name: "Sarah Kim",
    role: "Growth Marketer",
    initials: "SK",
  },
  {
    quote:
      "The agent plans scenes better than most editors I've worked with. Incredible control.",
    name: "Daniel Reyes",
    role: "Video Producer",
    initials: "DR",
  },
  {
    quote:
      "We scaled our content output 5x without hiring a single extra editor.",
    name: "Aisha Patel",
    role: "Head of Content",
    initials: "AP",
  },
] as const;

export function Testimonials() {
  return (
    <section className="px-4 py-16 sm:px-6 md:py-24 lg:px-8">
      <div className="mx-auto max-w-7xl">
        <Reveal>
          <h2 className="mx-auto max-w-3xl text-center text-3xl font-bold tracking-tight text-white sm:text-4xl">
            What Video Creators and Marketing Teams Say
          </h2>
        </Reveal>

        <div className="mt-12 grid grid-cols-1 gap-4 md:grid-cols-3">
          {testimonials.map(({ quote, name, role, initials }, index) => (
            <Reveal key={name} delay={index * 100} className="h-full">
              <figure className="group flex h-full flex-col rounded-2xl border border-[hsl(220_14%_20%)] bg-[hsl(0_0%_8%)] p-6 transition-all duration-300 hover:-translate-y-1 hover:border-[hsl(220_14%_35%)] hover:shadow-[0_24px_60px_-30px_rgba(0,0,0,0.8)]">
                <blockquote className="flex-1 text-sm leading-relaxed text-white/80">
                  &ldquo;{quote}&rdquo;
                </blockquote>
                <figcaption className="mt-6 flex items-center gap-3">
                  <div className="flex size-10 items-center justify-center rounded-full bg-gradient-to-br from-[hsl(263_70%_58%)] to-[hsl(190_95%_50%)] text-sm font-semibold text-white transition-transform duration-300 group-hover:scale-110">
                    {initials}
                  </div>
                  <div>
                    <div className="text-sm font-semibold text-white">{name}</div>
                    <div className="text-xs text-white/60">{role}</div>
                  </div>
                </figcaption>
              </figure>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
