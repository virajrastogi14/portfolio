"use client";

import { useEffect, useRef, useState } from "react";

interface Reel {
  src: string;
  caption: string;
}

const REELS: Reel[] = [
  { src: "/reels/reel-1.mp4", caption: "Making charges, explained" },
  { src: "/reels/reel-2.mp4", caption: "Gold vs digital gold" },
  { src: "/reels/reel-3.mp4", caption: "Be king — festive edit" },
  { src: "/reels/reel-4.mp4", caption: "Certified diamonds — what to look for" },
  { src: "/reels/reel-5.mp4", caption: "The craft behind the counter" },
];

function ReelCard({ reel }: { reel: Reel }) {
  const videoRef = useRef<HTMLVideoElement>(null);
  const cardRef = useRef<HTMLDivElement>(null);
  const [hasFile, setHasFile] = useState(true);

  useEffect(() => {
    const video = videoRef.current;
    const card = cardRef.current;
    if (!video || !card) return;

    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          video.play().catch(() => {});
        } else {
          video.pause();
        }
      },
      { threshold: 0.5 }
    );

    observer.observe(card);
    return () => observer.disconnect();
  }, []);

  return (
    <div
      ref={cardRef}
      className="snap-start shrink-0 w-[240px] sm:w-[280px] flex flex-col"
    >
      <div className="relative bg-ink aspect-[9/16] overflow-hidden">
        {hasFile ? (
          <video
            ref={videoRef}
            src={reel.src}
            muted
            loop
            playsInline
            preload="none"
            className="w-full h-full object-cover"
            onError={() => setHasFile(false)}
          />
        ) : null}

        {/* Placeholder shown when video file is not yet present */}
        {!hasFile && (
          <div className="absolute inset-0 flex flex-col items-center justify-center p-4 text-center bg-ink/90">
            <span className="font-mono text-[9px] uppercase tracking-widest text-hairline/60 leading-relaxed">
              Reel placeholder
              <br />
              {reel.src}
            </span>
          </div>
        )}

        {/* Gradient overlay at bottom */}
        <div className="absolute inset-x-0 bottom-0 h-16 bg-gradient-to-t from-ink/60 to-transparent pointer-events-none" />
      </div>

      <p className="font-mono text-[10px] uppercase tracking-widest text-steel mt-3 leading-relaxed">
        {reel.caption}
      </p>
    </div>
  );
}

export function ReelCarousel() {
  return (
    <div
      className="overflow-x-auto snap-x snap-mandatory flex gap-4 pb-4 -mx-6 px-6 lg:-mx-12 lg:px-12 scrollbar-none"
      style={{ WebkitOverflowScrolling: "touch" }}
      role="region"
      aria-label="Instagram reels from Kiran Jewels"
    >
      {REELS.map((reel, i) => (
        <ReelCard key={i} reel={reel} />
      ))}
    </div>
  );
}
