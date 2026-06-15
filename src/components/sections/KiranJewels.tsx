import { Reveal } from "@/components/ui/Reveal";

const BULLETS: React.ReactNode[] = [
  <>
    Mapped{" "}
    <strong className="text-ink font-semibold">25+</strong> years of gold and
    diamond jewellery accounting from first principles — inventory valuation,
    making charges, stone and labour costs, and stock movement — building the
    understanding that became the spec for every system built after.
  </>,
  <>
    Redesigned end-to-end operational workflows across the shop floor — stock
    intake, making charge calculation, and daily sales recording — replacing
    manual ledger processes and improving day-to-day operational accuracy
    across the business.
  </>,
  <>
    Built{" "}
    <strong className="text-ink font-semibold">kiranjewels.co.in</strong> from
    zero and executed an SEO-led digital strategy — ranking the business in the{" "}
    <strong className="text-ink font-semibold">top 5</strong> Google search
    results for key Kanpur jewellery terms, moving a{" "}
    <strong className="text-ink font-semibold">1999</strong>-founded institution
    from word-of-mouth to online-findable.
  </>,
  <>
    Designed and published a{" "}
    <strong className="text-ink font-semibold">
      custom inventory management system
    </strong>{" "}
    from scratch — now live as the primary tool running all shop floor
    operations, with no external vendor dependency.
  </>,
  <>
    Led <strong className="text-ink font-semibold">HUID</strong> (Hallmarking
    Unique ID) compliance for the business — mapping government regulations,
    structuring documentation workflows, and ensuring full adherence to BIS
    hallmarking mandates across all gold and diamond inventory.
  </>,
];

export function KiranJewels() {
  return (
    <section id="kiran-jewels" className="border-t border-hairline py-24">
      <div className="max-w-6xl mx-auto px-6 lg:px-12">
        <Reveal>
          <p className="font-mono text-xs tracking-widest uppercase text-steel mb-2">
            <span className="text-accent">// 03</span> — Kiran Jewels
            <span className="text-hairline mx-2">·</span>Est. 1999
            <span className="text-hairline mx-2">·</span>Kanpur, UP
          </p>
        </Reveal>

        <Reveal delay={60}>
          <div className="mt-10 mb-10 flex flex-col sm:flex-row sm:items-baseline sm:justify-between gap-1 sm:gap-4">
            <h3
              className="font-display font-bold text-xl tracking-tight text-ink"
              style={{ fontVariationSettings: '"opsz" 24' }}
            >
              Kiran Jewels
            </h3>
            <span className="font-mono text-[10px] uppercase tracking-widest text-steel/70 shrink-0">
              Kanpur · 2024–2025
            </span>
          </div>
        </Reveal>

        <Reveal delay={80}>
          <p className="font-mono text-[10px] uppercase tracking-widest text-accent mb-6">
            Builder &amp; Operator
          </p>
        </Reveal>

        <div className="max-w-2xl space-y-3">
          {BULLETS.map((b, i) => (
            <Reveal key={i} delay={100 + i * 60}>
              <div className="flex gap-3 text-[15px] text-steel leading-relaxed">
                <span
                  className="text-accent mt-1 shrink-0 font-mono text-[10px]"
                  aria-hidden
                >
                  —
                </span>
                <span>{b}</span>
              </div>
            </Reveal>
          ))}
        </div>

        <Reveal delay={400}>
          <div className="mt-8">
            <a
              href="https://kiranjewels.co.in"
              target="_blank"
              rel="noopener noreferrer"
              className="font-mono text-[10px] uppercase tracking-widest text-accent hover:underline underline-offset-4 transition-colors"
            >
              kiranjewels.co.in ↗
            </a>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
