import { Reveal } from "@/components/ui/Reveal";

export function About() {
  return (
    <section id="about" className="border-t border-hairline py-24">
      <div className="max-w-6xl mx-auto px-6 lg:px-12">
        <Reveal>
          <p className="font-mono text-xs tracking-widest uppercase text-steel mb-2">
            <span className="text-accent">// 01</span> — About
          </p>
        </Reveal>

        <div className="max-w-[640px] mt-8 space-y-6 text-base leading-[1.75] text-ink">
          <Reveal delay={60}>
            <p className="text-lg font-medium text-ink leading-relaxed">
              Two things define how I work — and they come from two very
              different contexts.
            </p>
          </Reveal>

          <Reveal delay={120}>
            <p className="text-steel">
              Close to a year at{" "}
              <span className="text-ink font-medium">Gain.pro</span> in
              Bangalore as a Research Analyst, covering{" "}
              <span className="text-ink font-semibold">850+</span> private
              companies across EMEA for PE and VC clients. Building the
              discipline of structured analysis: financial statements, regulatory
              filings, cross-source verification, outputs that go directly to
              fund managers. That&apos;s where I learned what rigour looks like
              at volume.
            </p>
          </Reveal>

          <Reveal delay={180}>
            <p className="text-steel">
              Simultaneously:{" "}
              <span className="text-ink font-medium">rebuilding how a 25-year-old
              Kanpur jewellery business operated.</span> Not as a consultant — as
              the person who studied the accounting from first principles, designed
              and shipped the software that now runs the shop floor, ranked the
              business in the{" "}
              <span className="text-ink font-semibold">top 5</span> Google search
              results, and navigated its HUID compliance end-to-end.{" "}
              <span className="text-ink font-medium">Operator work.</span>
            </p>
          </Reveal>

          <Reveal delay={240}>
            <p className="text-steel">
              I hold a BBA (Honours) in Finance from Christ (Deemed to be
              University), Bangalore. I&apos;m joining{" "}
              <span className="text-ink font-medium">XIM University Bhubaneswar</span>{" "}
              for the MBA-BM program (2026–2028) to combine both — the
              analyst&apos;s rigour from Gain.pro with the operator&apos;s
              instincts from Kiran Jewels — toward roles in deal advisory,
              corporate strategy, and corporate finance.
            </p>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
