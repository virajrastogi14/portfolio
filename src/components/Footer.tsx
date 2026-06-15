export function Footer() {
  return (
    <footer className="border-t border-hairline py-8 mt-4">
      <div className="max-w-6xl mx-auto px-6 lg:px-12">
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
          <p className="font-mono text-[10px] uppercase tracking-widest text-steel">
            © 2026 Viraj Rastogi
          </p>

          <div className="flex items-center gap-6">
            <a
              href="https://www.linkedin.com/in/virajrastogi"
              target="_blank"
              rel="noopener noreferrer"
              className="font-mono text-[10px] uppercase tracking-widest text-steel hover:text-accent transition-colors underline-offset-4 hover:underline"
            >
              LinkedIn ↗
            </a>
            <a
              href="mailto:virajrastogi1405@gmail.com"
              className="font-mono text-[10px] uppercase tracking-widest text-steel hover:text-accent transition-colors underline-offset-4 hover:underline"
            >
              Email
            </a>
          </div>
        </div>

        <p className="font-mono text-[9px] uppercase tracking-widest text-hairline mt-4">
          Built with Next.js + Tailwind CSS
        </p>
      </div>
    </footer>
  );
}
