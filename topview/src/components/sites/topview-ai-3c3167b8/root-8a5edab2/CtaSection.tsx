import { Reveal } from "@/components/motion/Reveal";

export function CtaSection() {
  return (
    <section className="px-4 py-20 sm:px-6 md:py-28 lg:px-8">
      <Reveal>
        <div className="mx-auto max-w-4xl rounded-3xl border border-[hsl(220_14%_20%)] bg-[hsl(0_0%_8%)] px-6 py-16 text-center sm:px-12">
          <h2 className="text-3xl font-bold tracking-tight text-white sm:text-4xl md:text-5xl">
            Create Your Next Video with Topview AI
          </h2>
          <p className="mx-auto mt-4 max-w-xl text-base text-white/60">
            Describe your idea and let agents handle the scenes, models, and
            assets.
          </p>
          <a
            href="#"
            className="mt-8 inline-flex items-center gap-2 rounded-xl bg-[hsl(263_70%_58%)] px-8 py-3.5 text-base font-medium text-white transition-all duration-300 hover:-translate-y-0.5 hover:bg-[hsl(263_70%_63%)] hover:shadow-[0_0_36px_rgba(147,108,250,0.45)]"
          >
            Start Creating
          </a>
        </div>
      </Reveal>
    </section>
  );
}
