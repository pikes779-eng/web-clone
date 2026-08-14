"use client"

import { useEffect, useRef, useState } from "react"
import type { ChangeEvent, DragEvent, ReactNode } from "react"
import {
  Check,
  ChevronDown as ChevronDownIcon,
  Image as ImageIcon,
  User as UserIcon,
  X as XIcon,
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

const languages: string[] = [
  "English",
  "中文",
  "日本語",
  "한국어",
  "Español",
  "Deutsch",
]

function ImageDrop({
  preview,
  onSelect,
  onClear,
  icon,
  tall,
}: {
  preview: string | null
  onSelect: (file: File | undefined) => void
  onClear: () => void
  icon: ReactNode
  tall?: boolean
}) {
  const [dragging, setDragging] = useState(false)
  const inputRef = useRef<HTMLInputElement>(null)

  function handleFiles(files: FileList | null) {
    const file = files?.[0]
    if (!file || !file.type.startsWith("image/")) return
    onSelect(file)
  }

  function handleDrop(event: DragEvent<HTMLDivElement>) {
    event.preventDefault()
    setDragging(false)
    handleFiles(event.dataTransfer.files)
  }

  return (
    <div
      role="button"
      tabIndex={0}
      onClick={() => inputRef.current?.click()}
      onKeyDown={(event) => {
        if (event.key === "Enter" || event.key === " ") inputRef.current?.click()
      }}
      onDragOver={(event) => {
        event.preventDefault()
        setDragging(true)
      }}
      onDragLeave={() => setDragging(false)}
      onDrop={handleDrop}
      className={cn(
        "relative w-full cursor-pointer overflow-hidden rounded-xl border border-dashed transition-all duration-200",
        tall ? "h-36" : "h-24",
        dragging
          ? "border-[hsl(150_60%_45%)] bg-[hsl(150_60%_45%)]/10"
          : "border-[hsl(0_0%_16%)] bg-[hsl(0_0%_10%)] hover:border-[hsl(150_60%_45%)]",
      )}
    >
      <input
        ref={inputRef}
        type="file"
        accept="image/*"
        className="hidden"
        onChange={(event: ChangeEvent<HTMLInputElement>) => {
          handleFiles(event.target.files)
          event.target.value = ""
        }}
      />

      {preview ? (
        <>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={preview}
            alt="Upload preview"
            className="absolute inset-0 h-full w-full object-cover"
          />
          <button
            type="button"
            onClick={(event) => {
              event.stopPropagation()
              onClear()
            }}
            aria-label="Remove image"
            className="absolute right-2 top-2 flex size-7 items-center justify-center rounded-full bg-black/60 text-white backdrop-blur transition-all duration-200 hover:bg-black/80 hover:scale-110"
          >
            <XIcon className="size-4" />
          </button>
        </>
      ) : (
        <div
          className={cn(
            "flex h-full flex-col items-center justify-center gap-2 text-[hsl(0_0%_60%)] transition-colors duration-200",
            dragging && "text-[hsl(150_60%_45%)]",
          )}
        >
          {icon}
          <span className="text-sm">Click or drag to upload an image</span>
        </div>
      )}
    </div>
  )
}

export function ControlPanel() {
  const [selectedModel, setSelectedModel] = useState<string>(models[0].name)
  const [prompt, setPrompt] = useState<string>("")
  const [resolution, setResolution] = useState<string>("48")
  const [language, setLanguage] = useState<string>("English")
  const [langOpen, setLangOpen] = useState(false)
  const [productPreview, setProductPreview] = useState<string | null>(null)
  const [avatarPreview, setAvatarPreview] = useState<string | null>(null)
  const langRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    function handlePointerDown(event: MouseEvent) {
      if (langRef.current && !langRef.current.contains(event.target as Node)) {
        setLangOpen(false)
      }
    }
    document.addEventListener("mousedown", handlePointerDown)
    return () => document.removeEventListener("mousedown", handlePointerDown)
  }, [])

  function readPreview(file: File | undefined) {
    if (!file) return null
    return URL.createObjectURL(file)
  }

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
                  "flex items-start gap-3 rounded-xl border p-3 text-left transition-all duration-200",
                  isSelected
                    ? "border-[hsl(150_60%_45%)] bg-[hsl(150_60%_45%)]/10 shadow-[0_8px_24px_-14px_hsl(150_60%_45%_/_0.6)]"
                    : "border-[hsl(0_0%_16%)] bg-[hsl(0_0%_10%)] hover:border-[hsl(0_0%_26%)] hover:bg-[hsl(0_0%_12%)]",
                )}
              >
                <span
                  className={cn(
                    "mt-0.5 flex size-5 shrink-0 items-center justify-center rounded-full border transition-colors duration-200",
                    isSelected
                      ? "border-[hsl(150_60%_45%)] bg-[hsl(150_60%_45%)]"
                      : "border-[hsl(0_0%_26%)]",
                  )}
                >
                  {isSelected && (
                    <Check className="size-3 text-black" strokeWidth={3} />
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
        <ImageDrop
          tall
          preview={productPreview}
          icon={<ImageIcon className="size-6" />}
          onSelect={(file) => setProductPreview(readPreview(file))}
          onClear={() => setProductPreview(null)}
        />
      </div>

      {/* Avatar (optional) */}
      <div className="flex flex-col gap-3">
        <h3 className="text-sm font-medium text-[hsl(0_0%_60%)]">
          Avatar (optional)
        </h3>
        <ImageDrop
          preview={avatarPreview}
          icon={<UserIcon className="size-6" />}
          onSelect={(file) => setAvatarPreview(readPreview(file))}
          onClear={() => setAvatarPreview(null)}
        />
      </div>

      {/* Prompt */}
      <div className="flex flex-col gap-3">
        <h3 className="text-sm font-medium text-[hsl(0_0%_60%)]">Prompt</h3>
        <textarea
          value={prompt}
          onChange={(event) => setPrompt(event.target.value)}
          maxLength={5000}
          placeholder="Describe the ad you want to create..."
          className="h-32 w-full resize-none rounded-xl border border-[hsl(0_0%_16%)] bg-[hsl(0_0%_10%)] p-3 text-sm text-white outline-none transition-all duration-200 placeholder:text-[hsl(0_0%_45%)] focus:border-[hsl(150_60%_45%)] focus:shadow-[0_0_0_3px_hsl(150_60%_45%_/_0.15)]"
        />
        <div className="flex justify-end text-xs text-[hsl(0_0%_45%)]">
          {prompt.length}/5000
        </div>
      </div>

      {/* Language */}
      <div className="flex flex-col gap-3">
        <h3 className="text-sm font-medium text-[hsl(0_0%_60%)]">Language</h3>
        <div ref={langRef} className="relative">
          <button
            type="button"
            onClick={() => setLangOpen((open) => !open)}
            className={cn(
              "flex w-full items-center justify-between rounded-xl border px-3 py-2.5 text-sm text-white transition-colors duration-200",
              langOpen
                ? "border-[hsl(150_60%_45%)] bg-[hsl(0_0%_12%)]"
                : "border-[hsl(0_0%_16%)] bg-[hsl(0_0%_10%)] hover:border-[hsl(0_0%_26%)]",
            )}
          >
            <span>{language}</span>
            <ChevronDownIcon
              className={cn(
                "size-4 text-[hsl(0_0%_60%)] transition-transform duration-200",
                langOpen && "rotate-180",
              )}
            />
          </button>

          <div
            className={cn(
              "absolute left-0 right-0 top-full z-20 mt-1 overflow-hidden rounded-xl border bg-[hsl(0_0%_10%)] transition-all duration-200 ease-out",
              langOpen
                ? "border-[hsl(0_0%_22%)] opacity-100 translate-y-0 shadow-[0_16px_40px_-16px_rgba(0,0,0,0.8)]"
                : "pointer-events-none border-transparent opacity-0 -translate-y-1",
            )}
          >
            <div className="grid transition-[grid-template-rows] duration-200 ease-out"
              style={{ gridTemplateRows: langOpen ? "1fr" : "0fr" }}
            >
              <div className="overflow-hidden">
                {languages.map((option) => {
                  const isActive = option === language
                  return (
                    <button
                      key={option}
                      type="button"
                      onClick={() => {
                        setLanguage(option)
                        setLangOpen(false)
                      }}
                      className={cn(
                        "flex w-full items-center justify-between px-3 py-2 text-sm transition-colors duration-150",
                        isActive
                          ? "bg-[hsl(150_60%_45%)]/15 text-[hsl(150_60%_45%)]"
                          : "text-white/80 hover:bg-[hsl(0_0%_14%)] hover:text-white",
                      )}
                    >
                      <span>{option}</span>
                      {isActive && <Check className="size-4" />}
                    </button>
                  )
                })}
              </div>
            </div>
          </div>
        </div>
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
                  "rounded-lg border px-3 py-2 text-sm font-medium transition-all duration-200 active:scale-95",
                  isActive
                    ? "border-[hsl(150_60%_45%)] bg-[hsl(150_60%_45%)]/15 text-[hsl(150_60%_45%)] shadow-[0_6px_18px_-10px_hsl(150_60%_45%_/_0.7)]"
                    : "border-[hsl(0_0%_16%)] bg-[hsl(0_0%_10%)] text-[hsl(0_0%_60%)] hover:border-[hsl(0_0%_26%)] hover:text-white",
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
