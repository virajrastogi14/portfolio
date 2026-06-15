"use client";

import { useReveal } from "@/hooks/useReveal";
import { cn } from "@/lib/utils";

interface RevealProps {
  children: React.ReactNode;
  className?: string;
  delay?: number;
  /** Render as a list item instead of a div */
  as?: "div" | "li";
}

export function Reveal({ children, className, delay = 0, as = "div" }: RevealProps) {
  const ref = useReveal<HTMLDivElement>();

  const props = {
    ref,
    className: cn("reveal", className),
    style: delay ? { transitionDelay: `${delay}ms` } : undefined,
  };

  if (as === "li") {
    return (
      <li {...props} ref={ref as React.Ref<HTMLLIElement>}>
        {children}
      </li>
    );
  }

  return (
    <div {...props}>
      {children}
    </div>
  );
}
