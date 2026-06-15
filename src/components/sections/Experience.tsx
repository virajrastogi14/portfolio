import { Reveal } from "@/components/ui/Reveal";

/* Numbers are bolded per the design spec — use ReactNode so <strong> renders inline */
const ROLES: {
  org: string;
  title: string;
  meta: string;
  bullets: React.ReactNode[];
}[] = [
  {
    org: "Gain.pro",
    title: "Research Analyst",
    meta: "Bangalore · Full-time · ~11 months",
    bullets: [
      <>
        Profiled{" "}
        <strong className="text-ink font-semibold">850+</strong> UK &amp;
        Ireland private companies — synthesising financial statements, regulatory
        filings, and industry data into PE/VC-ready outputs; improved output
        quality by{" "}
        <strong className="text-ink font-semibold">18%</strong> through
        structured synthesis and assumption frameworks.
      </>,
      <>
        Owned the{" "}
        <strong className="text-ink font-semibold">UK &amp; Ireland</strong>{" "}
        workstream end-to-end — sustaining{" "}
        <strong className="text-ink font-semibold">98%</strong> accuracy on
        company profiles and{" "}
        <strong className="text-ink font-semibold">96%</strong> output
        efficiency consistently across high-volume, concurrent engagement cycles.
      </>,
      <>
        Built sector depth in{" "}
        <strong className="text-ink font-semibold">Technology</strong> and{" "}
        <strong className="text-ink font-semibold">
          Healthcare (Specialist Care / Old Age Homes)
        </strong>{" "}
        in the UK — collaborating with the industry insights team to deliver
        diligence-grade insights across{" "}
        <strong className="text-ink font-semibold">8+</strong> client reports.
      </>,
      <>
        Mentored{" "}
        <strong className="text-ink font-semibold">3</strong> junior analysts on
        UK &amp; Ireland company research methodologies — onboarded and upskilled
        them, improving individual output efficiency by{" "}
        <strong className="text-ink font-semibold">40%</strong> within the team.
      </>,
      <>
        Built granular assumption frameworks for every insight — providing
        structured data and business model assumptions for associate verification,
        enabling faster sign-off and consistent quality floors across all
        deliverables.
      </>,
      <>
        Fast-tracked as the{" "}
        <strong className="text-ink font-semibold">first analyst</strong>{" "}
        authorised to publish company profiles directly without senior review —
        for companies with{" "}
        <strong className="text-ink font-semibold">EBITDA &lt; £5m</strong>,
        based on demonstrated accuracy and output standards.
      </>,
    ],
  },
];


export function Experience() {
  return (
    <section id="experience" className="border-t border-hairline py-24">
      <div className="max-w-6xl mx-auto px-6 lg:px-12">
        <Reveal>
          <p className="font-mono text-xs tracking-widest uppercase text-steel mb-2">
            <span className="text-accent">// 04</span> — Experience
          </p>
        </Reveal>

        <div className="mt-14 space-y-14 max-w-2xl">
          {ROLES.map((role, i) => (
            <Reveal key={role.org} delay={i * 80}>
              <article>
                <div className="flex flex-col sm:flex-row sm:items-baseline sm:justify-between gap-1 sm:gap-4 mb-1">
                  <h3
                    className="font-display font-bold text-xl tracking-tight text-ink"
                    style={{ fontVariationSettings: '"opsz" 24' }}
                  >
                    {role.org}
                  </h3>
                  <span className="font-mono text-[10px] uppercase tracking-widest text-steel/70 shrink-0">
                    {role.meta}
                  </span>
                </div>
                <p className="font-mono text-[10px] uppercase tracking-widest text-accent mb-5">
                  {role.title}
                </p>

                <ul className="space-y-3">
                  {role.bullets.map((b, j) => (
                    <li
                      key={j}
                      className="flex gap-3 text-[15px] text-steel leading-relaxed"
                    >
                      <span
                        className="text-accent mt-1 shrink-0 font-mono text-[10px]"
                        aria-hidden
                      >
                        —
                      </span>
                      <span>{b}</span>
                    </li>
                  ))}
                </ul>
              </article>
            </Reveal>
          ))}

        </div>
      </div>
    </section>
  );
}
