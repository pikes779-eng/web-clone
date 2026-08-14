import {
  Crop,
  Focus,
  Image,
  Mic,
  Move,
  ScanFace,
  SlidersHorizontal,
  Sparkles,
} from "lucide-react"

const tools = [
  { title: "Video Generation", Icon: Sparkles },
  { title: "Image Creation", Icon: Image },
  { title: "Character Swap", Icon: ScanFace },
  { title: "Upscaling", Icon: Focus },
  { title: "Motion Control", Icon: Move },
  { title: "Product Photography", Icon: Crop },
  { title: "Voiceover", Icon: Mic },
  { title: "Precision Controls", Icon: SlidersHorizontal },
] as const

export function SpecializedTools() {
  return (
    <section className="px-4 py-16 sm:px-6 md:py-24 lg:px-8">
      <div className="mx-auto max-w-7xl">
        <div className="mx-auto max-w-2xl text-center">
          <h2 className="text-3xl font-bold tracking-tight text-white sm:text-4xl">
            Specialized Tools When the Agent Needs Sharper Control
          </h2>
          <p className="mt-4 text-base text-white/60">
            Move from broad agent creation into focused tools for video
            generation, image creation, character swaps, upscaling, motion
            control, product photography, voiceover, and more.
          </p>
        </div>

        <div className="mt-12 grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4">
          {tools.map(({ title, Icon }) => (
            <div
              key={title}
              className="flex flex-col items-center gap-3 rounded-2xl border border-[hsl(220_14%_20%)] bg-[hsl(0_0%_8%)] p-6 text-center transition-colors hover:border-[hsl(220_14%_35%)]"
            >
              <div className="flex size-12 items-center justify-center rounded-xl bg-gradient-to-br from-zinc-900 to-black text-[hsl(190_95%_50%)]">
                <Icon className="size-6" />
              </div>
              <span className="text-sm font-medium text-white">{title}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
