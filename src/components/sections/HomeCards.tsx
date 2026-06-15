"use client";

import DisplayCards from "@/components/ui/display-cards";
import { User, Route, Gem, BarChart3, GraduationCap } from "lucide-react";

const BACK_CLASSES =
  "[grid-area:stack] before:absolute before:w-[100%] before:rounded-xl before:h-[100%] before:content-[''] before:bg-blend-overlay before:bg-background/60 grayscale-[100%] hover:before:opacity-0 before:transition-opacity before:duration-700 hover:grayscale-0 before:left-0 before:top-0";

// DOM order: first = back (most hidden), last = front (most visible)
const portfolioCards = [
  {
    icon: <GraduationCap className="size-4 text-amber-300" />,
    title: "05 — XIMB",
    description: "The next chapter, incoming.",
    date: "MBA-BM · Bhubaneswar · 2026–2028",
    iconClassName: "bg-ink",
    titleClassName: "text-ink",
    href: "#ximb",
    className: `${BACK_CLASSES} hover:-translate-y-12`,
  },
  {
    icon: <BarChart3 className="size-4 text-amber-300" />,
    title: "04 — Gain.pro",
    description: "850+ companies. One standard.",
    date: "Research Analyst · UK & Ireland",
    iconClassName: "bg-ink",
    titleClassName: "text-ink",
    href: "#experience",
    className: `${BACK_CLASSES} translate-x-8 translate-y-5 hover:-translate-y-7`,
  },
  {
    icon: <Gem className="size-4 text-amber-300" />,
    title: "03 — Kiran Jewels",
    description: "Operator from first principles.",
    date: "Top 5 Google · HUID · Est. 1999",
    iconClassName: "bg-ink",
    titleClassName: "text-ink",
    href: "#kiran-jewels",
    className: `${BACK_CLASSES} translate-x-16 translate-y-10 hover:-translate-y-2`,
  },
  {
    icon: <Route className="size-4 text-amber-300" />,
    title: "02 — Journey",
    description: "Five stops. One direction.",
    date: "Kanpur → Bangalore → Bhubaneswar",
    iconClassName: "bg-ink",
    titleClassName: "text-ink",
    href: "#journey",
    className: `${BACK_CLASSES} translate-x-24 translate-y-16 hover:translate-y-4`,
  },
  {
    icon: <User className="size-4 text-amber-300" />,
    title: "01 — About",
    description: "Something worth knowing.",
    date: "Finance × Strategy × Operations",
    iconClassName: "bg-ink",
    titleClassName: "text-accent",
    href: "#about",
    className:
      "[grid-area:stack] translate-x-32 translate-y-20 hover:translate-y-10",
  },
];

export function HomeCards() {
  return (
    <section className="border-t border-hairline bg-paper py-8 overflow-x-hidden">
      <div className="max-w-6xl mx-auto px-6 lg:px-12">
        <div className="flex items-center justify-center py-16 sm:py-24">
          <DisplayCards cards={portfolioCards} />
        </div>
      </div>
    </section>
  );
}
