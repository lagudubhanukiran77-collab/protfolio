import { motion } from "framer-motion";
import { BarChart3, Code2, Cpu, Database, Globe } from "lucide-react";
import { useState } from "react";
import { SKILL_CATEGORIES } from "../data/portfolioData";

const CATEGORY_ICONS: Record<string, typeof Code2> = {
  programming: Code2,
  "data-analytics": BarChart3,
  "web-technologies": Globe,
  development: Cpu,
  database: Database,
};

const LEVEL_BADGE_STYLES: Record<string, string> = {
  Basic: "border-blue-500/30 bg-blue-500/10 text-blue-200",
  Foundational: "border-cyan-500/30 bg-cyan-500/10 text-cyan-200",
  "Practical Exposure": "border-violet-500/30 bg-violet-500/10 text-violet-200",
  "Project Exposure": "border-indigo-500/30 bg-indigo-500/10 text-indigo-200",
};

export default function SkillsSection() {
  const [filter, setFilter] = useState<"all" | "analytics" | "engineering">("all");

  const visibleCategories =
    filter === "all"
      ? SKILL_CATEGORIES
      : SKILL_CATEGORIES.filter((cat) => cat.group === filter);

  return (
    <section id="skills" className="relative py-24 sm:py-32">
      <div className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-slate-800 to-transparent" />

      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div>
            <span className="font-mono text-xs font-medium uppercase tracking-[0.22em] text-blue-400">
              02 // TECHNICAL CAPABILITIES
            </span>
            <h2 className="mt-3 font-display text-3xl font-bold tracking-tight text-white sm:text-5xl">
              Honest Stack &amp; Foundations
            </h2>
            <p className="mt-3 max-w-2xl text-base text-slate-400">
              Categorized honestly by actual proficiency and practical exposure — no inflated
              percentages or exaggerated claims.
            </p>
          </div>

          <div
            role="tablist"
            aria-label="Filter skills by discipline"
            className="inline-flex rounded-xl border border-slate-800 bg-slate-900/75 p-1 backdrop-blur-md"
          >
            {[
              { id: "all", label: "All Skills" },
              { id: "analytics", label: "Data & Analytics" },
              { id: "engineering", label: "Web & Systems" },
            ].map((tab) => (
              <button
                key={tab.id}
                role="tab"
                aria-selected={filter === tab.id}
                type="button"
                onClick={() => setFilter(tab.id as "all" | "analytics" | "engineering")}
                className={`rounded-lg px-3.5 py-2 text-xs font-medium transition sm:text-sm ${
                  filter === tab.id
                    ? "bg-blue-600 text-white shadow-sm"
                    : "text-slate-400 hover:text-slate-200"
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>
        </div>

        <div className="mt-12 grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
          {visibleCategories.map((category, idx) => {
            const Icon = CATEGORY_ICONS[category.id] || Code2;
            return (
              <motion.div
                key={category.id}
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.45, delay: idx * 0.05 }}
                className="glass-panel flex flex-col justify-between rounded-2xl p-6 transition duration-300 hover:border-blue-500/35"
              >
                <div>
                  <div className="flex items-start justify-between gap-3">
                    <div className="inline-flex h-11 w-11 items-center justify-center rounded-xl border border-slate-700/80 bg-slate-900 text-blue-400">
                      <Icon className="h-5 w-5" />
                    </div>
                    <span className="font-mono text-[11px] uppercase tracking-wider text-slate-500">
                      {category.group === "analytics" ? "Analytics Track" : "Software Track"}
                    </span>
                  </div>

                  <h3 className="mt-4 font-display text-xl font-semibold text-white">
                    {category.title}
                  </h3>
                  <p className="mt-1 text-xs text-slate-400">{category.subtitle}</p>

                  <div className="mt-5 space-y-3">
                    {category.skills.map((skill) => (
                      <div
                        key={skill.name}
                        className="rounded-xl border border-slate-800/90 bg-[#060A16]/85 p-3.5"
                      >
                        <div className="flex items-center justify-between gap-2">
                          <span className="font-display text-sm font-semibold text-slate-100">
                            {skill.name}
                          </span>
                          <span
                            className={`rounded-full border px-2.5 py-0.5 font-mono text-[11px] font-medium ${
                              LEVEL_BADGE_STYLES[skill.level] ||
                              "border-slate-700 bg-slate-800 text-slate-300"
                            }`}
                          >
                            {skill.level}
                          </span>
                        </div>
                        <p className="mt-1.5 text-xs leading-relaxed text-slate-400">
                          {skill.note}
                        </p>
                      </div>
                    ))}
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
