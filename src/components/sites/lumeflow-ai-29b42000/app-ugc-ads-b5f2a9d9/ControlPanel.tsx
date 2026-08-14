"use client"

import { useState } from "react"
import {
  Check,
  ChevronDown as ChevronDownIcon,
  Image as ImageIcon,
  User as UserIcon,
} from "lucide-react"
import { cn } from "@/lib/utils"

type ModelOption = {
  name: string
  description: string
}

const models: ModelOption[] = [
  {
    name: "Seedance 2.0",
    description:
      "Create cinematic ad videos with smooth motion and realistic visuals.",
  },
  {
    name: "Veo 3.1",
    description:
      "Generate lifelike clips with precise camera control and natural motion.",
  },
  {
    name: "Kling 2.1",
    description:
      "Produce expressive short-form videos with vivid characters and scenes.",
  },
]

const resolutions: string[] = ["24", "48", "72"]

export function ControlPanel() {
  const [selectedModel, setSelectedModel] = useState<string>(models[0].name)
  const [prompt, setPrompt] = useState<string>("")
  const [resolution, setResolution] = useState<string>("48")

  return (
    <aside className="flex w-full flex-col gap-6 md:w-[460px] md:shrink-0">
      {/* Model */}
      <div className="flex flex-col gap-3">
        <h3 className="text-sm font-medium text-[hsl(0_0%_60%)]">Model</h3>
        <div className="flex flex-col gap-2">
          {models.map((model) => {
            const isSelected = selectedModel === model.name
            return (
              <button
                key={model.name}
                type="button"
                onClick={() => setSelectedModel(model.name)}
                className={cn(
                  "flex items-start gap-3 rounded-xl border p-3 text-left transition-colors",
                  isSelected
                    ? "border-[hsl(150_60%_45%)] bg-[hsl(150_60%_45%)]/10"
                    : "border-[hsl(0_0%_16%)] bg-[hsl(0_0%_10%)] hover:border-[hsl(0_0%_26%)]",
                )}
              >
                <span
                  className={cn(
                    "mt-0.5 flex size-5 shrink-0 items-center justify-center rounded-full border",
                    isSelected
                      ? "border-[hsl(150_60%_45%)]"
                      : "border-[hsl(0_0%_26%)]",
                  )}
                >
                  {isSelected && (
                    <Check className="size-3 text-[hsl(150_60%_45%)]" />
                  )}
                </span>
                <span className="flex flex-col gap-0.5">
                  <span className="text-sm font-medium text-white">
                    {model.name}
                  </span>
                  <span className="text-xs leading-relaxed text-[hsl(0_0%_60%)]">
                    {model.description}
                  </span>
                </span>
              </button>
            )
          })}
        </div>
      </div>

      {/* Product */}
      <div className="flex flex-col gap-3">
        <h3 className="text-sm font-medium text-[hsl(0_0%_60%)]">Product</h3>
        <button
          type="button"
          className="flex h-36 w-full flex-col items-center justify-center gap-2 rounded-xl border border-dashed border-[hsl(0_0%_16%)] bg-[hsl(0_0%_10%)] text-[hsl(0_0%_60%)] transition-colors hover:border-[hsl(150_60%_45%)] hover:text-[hsl(150_60%_45%)]"
        >
          <ImageIcon className="size-6" />
          <span className="text-sm">Click to upload an image</span>
        </button>
      </div>

      {/* Avatar (optional) */}
      <div className="flex flex-col gap-3">
        <h3 className="text-sm font-medium text-[hsl(0_0%_60%)]">
          Avatar (optional)
        </h3>
        <button
          type="button"
          className="flex h-24 w-full flex-col items-center justify-center gap-2 rounded-xl border border-dashed border-[hsl(0_0%_16%)] bg-[hsl(0_0%_10%)] text-[hsl(0_0%_60%)] transition-colors hover:border-[hsl(150_60%_45%)] hover:text-[hsl(150_60%_45%)]"
        >
          <UserIcon className="size-6" />
          <span className="text-sm">Click to upload an image</span>
        </button>
      </div>

      {/* Prompt */}
      <div className="flex flex-col gap-3">
        <h3 className="text-sm font-medium text-[hsl(0_0%_60%)]">Prompt</h3>
        <textarea
          value={prompt}
          onChange={(event) => setPrompt(event.target.value)}
          maxLength={5000}
          placeholder="Describe the ad you want to create..."
          className="h-32 w-full resize-none rounded-xl border border-[hsl(0_0%_16%)] bg-[hsl(0_0%_10%)] p-3 text-sm text-white outline-none transition-colors placeholder:text-[hsl(0_0%_45%)] focus:border-[hsl(150_60%_45%)]"
        />
        <div className="flex justify-end text-xs text-[hsl(0_0%_45%)]">
          {prompt.length}/5000
        </div>
      </div>

      {/* Language */}
      <div className="flex flex-col gap-3">
        <h3 className="text-sm font-medium text-[hsl(0_0%_60%)]">Language</h3>
        <button
          type="button"
          className="flex items-center justify-between rounded-xl border border-[hsl(0_0%_16%)] bg-[hsl(0_0%_10%)] px-3 py-2.5 text-sm text-white transition-colors hover:border-[hsl(0_0%_26%)]"
        >
          <span>English</span>
          <ChevronDownIcon className="size-4 text-[hsl(0_0%_60%)]" />
        </button>
      </div>

      {/* Resolution */}
      <div className="flex flex-col gap-3">
        <h3 className="text-sm font-medium text-[hsl(0_0%_60%)]">Resolution</h3>
        <div className="grid grid-cols-3 gap-2">
          {resolutions.map((option) => {
            const isActive = resolution === option
            return (
              <button
                key={option}
                type="button"
                onClick={() => setResolution(option)}
                className={cn(
                  "rounded-lg border px-3 py-2 text-sm font-medium transition-colors",
                  isActive
                    ? "border-[hsl(150_60%_45%)] bg-[hsl(150_60%_45%)]/15 text-[hsl(150_60%_45%)]"
                    : "border-[hsl(0_0%_16%)] bg-[hsl(0_0%_10%)] text-[hsl(0_0%_60%)] hover:text-white",
                )}
              >
                {option}
              </button>
            )
          })}
        </div>
      </div>
    </aside>
  )
}
