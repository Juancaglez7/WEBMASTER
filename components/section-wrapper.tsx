import type { ReactNode } from "react";

import { cn } from "@/lib/cn";

import { DecorativeShape } from "./decorative-shape";

type SectionTone = "white" | "mist" | "mint";

type SectionWrapperProps = {
  children: ReactNode;
  id?: string;
  className?: string;
  contentClassName?: string;
  tone?: SectionTone;
  pattern?: boolean;
  shape?: boolean;
};

const toneClasses: Record<SectionTone, string> = {
  white: "bg-white",
  mist: "bg-[#f8fbfa]",
  mint: "bg-[#edf8f6]"
};

export function SectionWrapper({
  children,
  id,
  className,
  contentClassName,
  tone = "white",
  pattern = false,
  shape = false
}: SectionWrapperProps) {
  return (
    <section id={id} className={cn("relative overflow-hidden py-14 sm:py-20", toneClasses[tone], className)}>
      {pattern ? <div className="section-pattern absolute inset-0" aria-hidden="true" /> : null}
      {shape ? (
        <>
          <DecorativeShape className="-right-20 -top-20 h-64 w-64" />
          <DecorativeShape variant="wave" className="-bottom-10 -left-16 h-44 w-72" />
        </>
      ) : null}
      <div className={cn("container-shell relative z-10", contentClassName)}>{children}</div>
    </section>
  );
}
