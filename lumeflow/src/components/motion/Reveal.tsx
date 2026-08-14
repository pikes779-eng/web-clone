"use client";

import type { ReactNode } from "react";
import { useInView } from "@/lib/useInView";
import { cn } from "@/lib/utils";

type Direction = "up" | "down" | "left" | "right" | "none";

const hiddenByDirection: Record<Direction, string> = {
  up: "translate-y-10",
  down: "-translate-y-10",
  left: "translate-x-10",
  right: "-translate-x-10",
  none: "",
};

type RevealProps = {
  children: ReactNode;
  className?: string;
  /** Stagger delay in milliseconds. */
  delay?: number;
  direction?: Direction;
  /** Duration override in ms (default 700). */
  duration?: number;
};

export function Reveal({
  children,
  className,
  delay = 0,
  direction = "up",
  duration = 700,
}: RevealProps) {
  const { ref, inView } = useInView<HTMLDivElement>();

  return (
    <div
      ref={ref}
      style={{ transitionDelay: `${delay}ms`, transitionDuration: `${duration}ms` }}
      className={cn(
        "transition-[opacity,transform] ease-[cubic-bezier(0.22,1,0.36,1)] will-change-[transform,opacity]",
        "motion-reduce:transform-none motion-reduce:opacity-100 motion-reduce:transition-none",
        inView ? "translate-x-0 translate-y-0 opacity-100" : cn("opacity-0", hiddenByDirection[direction]),
        className,
      )}
    >
      {children}
    </div>
  );
}
