import { Reveal } from "@/components/ui/Reveal";

export function XIMB() {
  return (
    <section id="ximb" className="border-t border-hairline py-24">
      <div className="max-w-6xl mx-auto px-6 lg:px-12">
        <Reveal>
          <p className="font-mono text-xs tracking-widest uppercase text-steel mb-2">
            <span className="text-accent">// 05</span> — XIMB
            <span className="text-hairline mx-2">·</span>What&apos;s Next
          </p>
        </Reveal>

        <div className="mt-12 grid grid-cols-1 lg:grid-cols-[1fr_280px] gap-12 lg:gap-20">
          {/* Copy */}
          <div className="space-y-5 text-[15px] leading-[1.75] text-steel max-w-prose">
            <Reveal delay={60}>
              <h2
                className="font-display font-bold text-3xl text-ink tracking-tight mb-6"
                style={{ fontVariationSettings: '"opsz" 36' }}
              >
                XIM University Bhubaneswar
                <br />
                MBA-BM, 2026–2028
              </h2>
            </Reveal>

            <Reveal delay={120}>
              <p>
                I&apos;m joining the MBA-BM program at XIM University
                Bhubaneswar to build on this foundation — combining the
                analytical training from Gain.pro with the operating experience
                from Kiran Jewels.
              </p>
            </Reveal>

            <Reveal delay={180}>
              <p>
                I&apos;m particularly interested in deal advisory, corporate
                strategy, and roles where financial analysis meets real
                operating decisions — the kind of work that sits between a
                model and a market.
              </p>
            </Reveal>
          </div>

          {/* Focus areas */}
          <Reveal delay={100}>
            <div className="self-start">
              <p className="font-mono text-[9px] uppercase tracking-widest text-steel/60 mb-4">
                Focus areas
              </p>
              <ul className="space-y-3">
                {[
                  "Deal advisory",
                  "Corporate strategy",
                  "Corporate finance",
                  "Private equity / VC",
                  "GCC / global capability centres",
                ].map((area) => (
                  <li
                    key={area}
                    className="flex items-center gap-3 font-mono text-[11px] uppercase tracking-widest text-steel"
                  >
                    <span className="text-accent" aria-hidden>
                      →
                    </span>
                    {area}
                  </li>
                ))}
              </ul>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
