import { ArrowUp, Github, Linkedin, Mail, Sparkles } from "lucide-react";
import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { PERSONAL_INFO } from "../data/portfolioData";

export default function Footer() {
  const [showTop, setShowTop] = useState(false);

  useEffect(() => {
    const onScroll = () => setShowTop(window.scrollY > 520);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <>
      <footer className="border-t border-slate-800/80 bg-[#03050D] py-12">
        <div className="mx-auto flex max-w-7xl flex-col items-start justify-between gap-6 px-5 sm:flex-row sm:items-center sm:px-8">
          <div>
            <div className="flex items-center gap-2.5">
              <span className="font-display text-base font-bold tracking-wide text-white">
                BHANU KIRAN
              </span>
              <span className="rounded-full border border-slate-800 bg-slate-900 px-2.5 py-0.5 font-mono text-[10px] text-slate-400">
                VIET · 2024–2028
              </span>
            </div>
            <p className="mt-1.5 text-xs text-slate-400">
              Aspiring Data Analyst · B.Tech Data Science Student · Goal: Data Engineer
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-4">
            <a
              href={`mailto:${PERSONAL_INFO.email}`}
              aria-label="Email Bhanu Kiran"
              className="rounded-lg border border-slate-800 bg-slate-900/70 p-2 text-slate-400 transition hover:border-blue-500/40 hover:text-white"
            >
              <Mail className="h-4 w-4" />
            </a>
            <a
              href={PERSONAL_INFO.linkedin}
              target="_blank"
              rel="noreferrer noopener"
              aria-label="LinkedIn profile"
              className="rounded-lg border border-slate-800 bg-slate-900/70 p-2 text-slate-400 transition hover:border-blue-500/40 hover:text-white"
            >
              <Linkedin className="h-4 w-4" />
            </a>
            <a
              href={PERSONAL_INFO.github}
              target="_blank"
              rel="noreferrer noopener"
              aria-label="GitHub profile"
              className="rounded-lg border border-slate-800 bg-slate-900/70 p-2 text-slate-400 transition hover:border-blue-500/40 hover:text-white"
            >
              <Github className="h-4 w-4" />
            </a>
            <Link
              to="/admin"
              className="inline-flex items-center gap-1.5 rounded-lg border border-slate-800 bg-slate-900/70 px-3 py-2 font-mono text-[11px] text-slate-400 transition hover:border-violet-500/40 hover:text-violet-200"
            >
              <Sparkles className="h-3.5 w-3.5 text-violet-400" />
              <span>Visual Studio (Admin)</span>
            </Link>
          </div>
        </div>
      </footer>

      {showTop && (
        <button
          type="button"
          onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
          aria-label="Back to top"
          className="fixed bottom-6 right-6 z-40 inline-flex h-11 w-11 items-center justify-center rounded-xl border border-blue-500/40 bg-[#080D1D]/90 text-blue-300 shadow-lg backdrop-blur-xl transition hover:-translate-y-0.5 hover:bg-blue-600 hover:text-white focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-400"
        >
          <ArrowUp className="h-5 w-5" />
        </button>
      )}
    </>
  );
}
