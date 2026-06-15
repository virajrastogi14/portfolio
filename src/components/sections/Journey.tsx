"use client";

import { useReveal } from "@/hooks/useReveal";
import { Reveal } from "@/components/ui/Reveal";

const MILESTONES = [
  {
    date: "Kanpur, UP",
    label: "Origin",
    title: "Where it started",
    body: "Grew up in Kanpur, around Kiran Jewels — the family business his father, a GIA Graduate Gemologist, has run since 1999.",
  },
  {
    date: "2020–2023 · Bangalore",
    label: "BBA (Hons.) Finance",
    title: "Christ (Deemed to be University)",
    body: "Built foundations in financial accounting, statistics, and corporate finance.",
  },
  {
    date: "~11 months · Bangalore",
    label: "Research Analyst, Gain.pro",
    title: "Gain.pro",
    body: "Full-time. Covered 850+ private companies across EMEA markets for PE/VC clients — company profiling, data verification, sector mapping.",
  },
  {
    date: "2024–2025 · Kanpur",
    label: "Builder & Operator, Kiran Jewels",
    title: "Kiran Jewels",
    body: "Studied the business's accounting (inventory valuation, making charges, stock movement) to spec an inventory management system. Designed and built the system — now live on the shop floor. Built the company website and led its digital presence and marketing.",
  },
  {
    date: "2026–2028 · Bhubaneswar",
    label: "MBA-BM, XIMB",
    title: "XIM University Bhubaneswar",
    body: "Incoming. Focus on strategy, deal advisory, and corporate finance.",
  },
];

function TimelineTrack() {
  const ref = useReveal<HTMLDivElement>("in-view", 0.05);
  return (
    <div
      ref={ref}
      className="timeline-track absolute left-0 top-3 bottom-3 w-px bg-hairline hidden sm:block"
      aria-hidden
    />
  );
}

export function Journey() {
  return (
    <section id="journey" className="border-t border-hairline py-24">
      <div className="max-w-6xl mx-auto px-6 lg:px-12">
        <Reveal>
          <p className="font-mono text-xs tracking-widest uppercase text-steel mb-2">
            <span className="text-accent">// 02</span> — The Journey
          </p>
        </Reveal>

        <div className="mt-14 relative">
          <TimelineTrack />

          <ol className="space-y-0">
            {MILESTONES.map((m, i) => (
              <Reveal key={i} delay={i * 80} as="li">
                <article className="sm:grid sm:grid-cols-[180px_1fr] sm:gap-10 pb-12 sm:pl-6 relative">
                  {/* Timeline dot */}
                  <div
                    className="hidden sm:block absolute -left-1.5 top-1.5 w-3 h-3 rounded-full border-2 border-accent bg-paper"
                    aria-hidden
                  />

                  {/* Left: date */}
                  <div className="mb-2 sm:mb-0 sm:pt-0.5 sm:text-right">
                    <span className="font-mono text-[11px] uppercase tracking-widest text-steel leading-relaxed">
                      {m.date}
                    </span>
                  </div>

                  {/* Right: content */}
                  <div>
                    <p className="font-mono text-[10px] uppercase tracking-widest text-accent mb-1">
                      {m.label}
                    </p>
                    <h3
                      className="font-display font-bold text-xl leading-snug tracking-tight text-ink mb-2"
                      style={{ fontVariationSettings: '"opsz" 24' }}
                    >
                      {m.title}
                    </h3>
                    <p className="text-[15px] text-steel leading-relaxed max-w-prose">
                      {m.body}
                    </p>
                  </div>
                </article>
              </Reveal>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
