"use client";

import { useState, useEffect } from "react";
import { cn } from "@/lib/utils";


export function Header() {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={cn(
        "sticky top-0 z-50 border-b border-hairline transition-colors duration-200",
        scrolled ? "bg-paper/95 backdrop-blur-sm" : "bg-paper"
      )}
    >
      <div className="max-w-6xl mx-auto px-6 lg:px-12 h-14 flex items-center">
        <a
          href="#"
          className="font-mono text-xs tracking-widest uppercase text-ink hover:text-accent transition-colors"
        >
          Viraj Rastogi
        </a>
      </div>
    </header>
  );
}
