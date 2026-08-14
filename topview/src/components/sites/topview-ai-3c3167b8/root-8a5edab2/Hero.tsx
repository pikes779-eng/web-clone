import { Sparkles } from "lucide-react";

import { Reveal } from "@/components/motion/Reveal";

export function Hero() {
  return (
    <section className="relative overflow-hidden px-4 py-20 sm:px-6 md:py-28 lg:px-8">
      <div className="pointer-events-none absolute inset-0 -z-10">
        <div className="absolute left-1/2 top-0 h-72 w-72 -translate-x-1/2 animate-[hero-blob_8s_ease-in-out_infinite] rounded-full bg-[hsl(263_70%_58%)]/30 blur-[120px]" />
        <div className="absolute right-1/4 top-1/3 h-60 w-60 animate-[hero-blob_10s_ease-in-out_infinite_1s] rounded-full bg-[hsl(190_95%_50%)]/20 blur-[120px]" />
        <div className="absolute bottom-0 left-1/4 h-56 w-56 animate-[hero-blob_12s_ease-in-out_infinite_2s] rounded-full bg-[hsl(263_70%_58%)]/15 blur-[110px]" />
      </div>

      <div className="mx-auto max-w-4xl text-center">
        <Reveal duration={800}>
          <h1 className="text-4xl font-bold leading-tight tracking-tight text-white sm:text-5xl md:text-6xl">
            Create Films and Marketing Videos with Agents
          </h1>
        </Reveal>

        <Reveal delay={120} duration={800}>
          <p className="mx-auto mt-6 max-w-2xl text-base text-white/60 sm:text-lg">
            Describe your idea or add a script, reference video, or product URL.
            Topview plans scenes, selects the right models, generates assets,
            and keeps every shot editable.
          </p>
        </Reveal>

        <Reveal delay={240} duration={800}>
          <div className="mx-auto mt-10 max-w-2xl">
            <div className="flex items-center gap-2 rounded-2xl border border-[hsl(220_14%_20%)] bg-[hsl(0_0%_8%)] p-2 pl-4 transition-colors duration-300 focus-within:border-[hsl(263_70%_58%)]">
              <Sparkles className="size-5 shrink-0 text-[hsl(190_95%_50%)]" />
              <input
                type="text"
                placeholder="Describe the video you want to create..."
                className="w-full bg-transparent text-sm text-white placeholder:text-white/40 focus:outline-none"
              />
              <button
                type="button"
                className="shrink-0 rounded-xl bg-[hsl(263_70%_58%)] px-4 py-2.5 text-sm font-medium text-white transition-all duration-200 hover:bg-[hsl(263_70%_63%)] hover:shadow-[0_0_24px_rgba(147,108,250,0.4)]"
              >
                Generate
              </button>
            </div>
            <div className="mt-4 flex flex-wrap items-center justify-center gap-2">
              <span className="text-sm text-white/40">Try:</span>
              <button
                type="button"
                className="rounded-full border border-[hsl(220_14%_20%)] bg-[hsl(0_0%_8%)] px-3 py-1.5 text-xs text-white/70 transition-all duration-200 hover:-translate-y-0.5 hover:border-[hsl(263_70%_58%)] hover:text-white"
              >
                Ask Topview to create a UGC-style product ad
              </button>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
