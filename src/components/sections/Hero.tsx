"use client";

import Image from "next/image";
import { useState } from "react";

function Headshot() {
  const [error, setError] = useState(false);

  return (
    /* Replace with actual headshot — CSS filter desaturates to match the
       corporate/minimal tone. A clean studio or LinkedIn-style headshot
       will perform better here than a showroom photo. */
    <div className="relative w-36 sm:w-full aspect-[3/4] bg-hairline overflow-hidden">
      {!error && (
        <Image
          src="/images/viraj-headshot.png"
          alt="Viraj Rastogi"
          fill
          className="object-cover object-top"
          style={{ filter: "grayscale(40%) contrast(1.05)" }}
          priority
          sizes="(max-width: 640px) 144px, (max-width: 1024px) 176px, 208px"
          onError={() => setError(true)}
        />
      )}
      {error && (
        <div
          aria-hidden
          className="absolute inset-0 flex flex-col items-center justify-center p-4 text-center"
        >
          <span className="font-mono text-[9px] uppercase tracking-widest text-steel leading-relaxed">
            Headshot
            <br />
            /public/images/
            <br />
            viraj-headshot.jpg
          </span>
        </div>
      )}
    </div>
  );
}

export function Hero() {
  return (
    <section className="max-w-6xl mx-auto px-6 lg:px-12 pt-20 pb-28">
      {/* flex-col on mobile (text first, headshot below) → flex-row on desktop */}
      <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-12">
        {/* Left: text content */}
        <div className="flex-1 max-w-xl">
          <p
            className="hero-item font-mono text-xs tracking-widest uppercase text-accent mb-6"
            style={{ animationDelay: "60ms" }}
          >
            // Incoming · MBA-BM · XIMB 2026–2028
          </p>

          <h1
            className="hero-item font-display font-black text-5xl sm:text-6xl lg:text-7xl leading-[1.0] tracking-tight text-ink mb-4"
            style={{
              animationDelay: "140ms",
              fontVariationSettings: '"opsz" 72',
            }}
          >
            Viraj
            <br />
            Rastogi
          </h1>

          <p
            className="hero-item text-lg text-steel leading-relaxed mb-10 max-w-md"
            style={{ animationDelay: "220ms" }}
          >
            Finance and strategy, grounded in a family business that&apos;s
            been keeping ledgers since 1999.
          </p>

          <div
            className="hero-item flex flex-wrap items-center gap-x-6 gap-y-3"
            style={{ animationDelay: "300ms" }}
          >
            <a
              href="https://www.linkedin.com/in/virajrastogi"
              target="_blank"
              rel="noopener noreferrer"
              className="font-mono text-xs tracking-widest uppercase text-ink border-b border-ink/30 hover:border-accent hover:text-accent transition-colors pb-0.5"
            >
              LinkedIn ↗
            </a>
            <a
              href="mailto:virajrastogi1405@gmail.com"
              className="font-mono text-xs tracking-widest uppercase text-ink border-b border-ink/30 hover:border-accent hover:text-accent transition-colors pb-0.5"
            >
              Email
            </a>
          </div>
        </div>

        {/* Right: headshot — stacks below text on mobile, floats right on desktop */}
        <div
          className="hero-item sm:w-44 lg:w-52 shrink-0"
          style={{ animationDelay: "180ms" }}
        >
          <Headshot />
          <p className="font-mono text-[9px] uppercase tracking-widest text-steel/50 mt-2 text-center sm:text-left">
            MBA-BM · XIMB &apos;28
          </p>
        </div>
      </div>
    </section>
  );
}
