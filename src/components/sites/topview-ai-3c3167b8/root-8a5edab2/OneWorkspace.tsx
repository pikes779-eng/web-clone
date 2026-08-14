import { AudioLines, Clapperboard, Images } from "lucide-react"

const columns = [
  {
    title: "Cinematic Motion and Scene Output",
    description:
      "Generate cinematic video with controlled camera moves and cohesive scene design.",
    Icon: Clapperboard,
  },
  {
    title: "Visual Assets Before and After Video",
    description:
      "Create still images, then reuse them as consistent frames for video generation.",
    Icon: Images,
  },
  {
    title: "People, Dialogue, and Localization",
    description:
      "Add characters, voiceovers, and translated dialogue for any market.",
    Icon: AudioLines,
  },
] as const

export function OneWorkspace() {
  return (
    <section className="px-4 py-16 sm:px-6 md:py-24 lg:px-8">
      <div className="mx-auto max-w-7xl">
        <div className="mx-auto max-w-2xl text-center">
          <h2 className="text-3xl font-bold tracking-tight text-white sm:text-4xl">
            One Workspace, Many Creative Engines
          </h2>
          <p className="mt-4 text-base text-white/60">
            Topview routes creative work across video, image, avatar, voice, and
            localization capabilities so every project stays in a single flow.
          </p>
        </div>

        <div className="mt-12 grid grid-cols-1 gap-4 md:grid-cols-3">
          {columns.map(({ title, description, Icon }) => (
            <div
              key={title}
              className="rounded-2xl border border-[hsl(220_14%_20%)] bg-[hsl(0_0%_8%)] p-6"
            >
              <div className="flex size-11 items-center justify-center rounded-xl bg-[hsl(190_95%_50%)]/15 text-[hsl(190_95%_50%)]">
                <Icon className="size-5" />
              </div>
              <h3 className="mt-4 text-lg font-semibold text-white">{title}</h3>
              <p className="mt-2 text-sm text-white/60">{description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
