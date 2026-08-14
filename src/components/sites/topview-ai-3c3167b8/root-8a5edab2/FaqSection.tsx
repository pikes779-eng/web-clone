"use client"

import { useState } from "react"
import { ChevronDown } from "lucide-react"

import { cn } from "@/lib/utils"

const faqs = [
  {
    question: "What is Topview AI?",
    answer:
      "Topview AI is an agent-powered video creation platform that turns your ideas, scripts, or reference videos into finished films and marketing videos.",
  },
  {
    question: "What is Canvas best for?",
    answer:
      "Canvas is ideal for planning multi-scene projects where you want to keep every shot editable, from script to final render.",
  },
  {
    question: "How does the Canvas agent turn an idea into a video?",
    answer:
      "The agent breaks your idea into scenes, selects the right models, generates the assets, and assembles them into a coherent, editable timeline.",
  },
  {
    question: "Do beginners need video production skills?",
    answer:
      "No. Topview is designed so anyone can create polished video by describing what they want, with no prior editing experience required.",
  },
] as const

export function FaqSection() {
  const [openIndex, setOpenIndex] = useState<number | null>(0)

  return (
    <section className="px-4 py-16 sm:px-6 md:py-24 lg:px-8">
      <div className="mx-auto max-w-3xl">
        <h2 className="text-center text-3xl font-bold tracking-tight text-white sm:text-4xl">
          Topview AI Video Creation FAQ
        </h2>

        <div className="mt-10 space-y-3">
          {faqs.map((faq, index) => {
            const isOpen = openIndex === index
            return (
              <div
                key={faq.question}
                className="overflow-hidden rounded-2xl border border-[hsl(220_14%_20%)] bg-[hsl(0_0%_8%)]"
              >
                <button
                  type="button"
                  onClick={() => setOpenIndex(isOpen ? null : index)}
                  className="flex w-full items-center justify-between gap-4 px-5 py-4 text-left"
                >
                  <span className="text-sm font-semibold text-white sm:text-base">
                    {faq.question}
                  </span>
                  <ChevronDown
                    className={cn(
                      "size-5 shrink-0 text-white/60 transition-transform",
                      isOpen && "rotate-180",
                    )}
                  />
                </button>
                <div
                  className={cn(
                    "grid transition-all",
                    isOpen ? "grid-rows-[1fr]" : "grid-rows-[0fr]",
                  )}
                >
                  <div className="overflow-hidden">
                    <p className="px-5 pb-5 text-sm text-white/60">
                      {faq.answer}
                    </p>
                  </div>
                </div>
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
