import { Sparkles } from "lucide-react"

export function TopBar() {
  return (
    <header className="flex items-center justify-between border-b border-[hsl(0_0%_16%)] px-4 py-3 md:px-6">
      <div className="flex items-center gap-2.5">
        <span className="flex size-7 items-center justify-center rounded-lg bg-[hsl(150_60%_45%)]">
          <Sparkles className="size-4 text-white" />
        </span>
        <span className="text-lg font-semibold tracking-tight text-white">
          LumeFlow
        </span>
      </div>

      <div className="flex items-center gap-2">
        <button
          type="button"
          className="hidden rounded-full border border-[hsl(0_0%_16%)] px-4 py-1.5 text-sm font-medium text-white transition-colors hover:border-[hsl(0_0%_28%)] hover:bg-[hsl(0_0%_10%)] sm:inline-flex"
        >
          Upgrade Now
        </button>
        <button
          type="button"
          className="rounded-full border border-[hsl(0_0%_16%)] px-4 py-1.5 text-sm font-medium text-white transition-colors hover:border-[hsl(0_0%_28%)] hover:bg-[hsl(0_0%_10%)]"
        >
          Login
        </button>
        <button
          type="button"
          className="rounded-full bg-[hsl(150_60%_45%)] px-4 py-1.5 text-sm font-medium text-white transition-all duration-200 hover:bg-[hsl(150_60%_40%)] hover:shadow-[0_0_20px_-4px_hsl(150_60%_45%_/_0.7)] active:scale-95"
        >
          Create
        </button>
      </div>
    </header>
  )
}
