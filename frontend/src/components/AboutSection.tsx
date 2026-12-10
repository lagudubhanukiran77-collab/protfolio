import { motion } from "framer-motion";
import { Compass, Database, Layers, Lightbulb } from "lucide-react";
import { PERSONAL_INFO, VERIFIED_METRICS } from "../data/portfolioData";

const PILLARS = [
  {
    icon: Database,
    title: "Data Analysis & Clarity",
    description:
      "Focusing on structuring, querying, and interpreting datasets so decisions rest on observable evidence rather than guesswork.",
  },
  {
    icon: Layers,
    title: "Practical Full-Stack Building",
    description:
      "Connecting analytical thinking with clean web software so users can actually interact with data workflows.",
  },
  {
    icon: Compass,
    title: "Road to Data Engineering",
    description:
      "Developing strong fundamentals across Python, SQL, and database modeling today to grow into scalable data engineering.",
  },
  {
    icon: Lightbulb,
    title: "Curiosity & Problem-Solving",
    description:
      "From healthcare exploration to multilingual agriculture concepts, translating real problems into structured prototypes.",
  },
];

export default function AboutSection() {
  return (
    <section id="about" className="relative py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        {/* Verified Quantitative Overview Strip */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.55 }}
          className="mb-20 grid grid-cols-2 gap-4 lg:grid-cols-4"
        >
          {VERIFIED_METRICS.map((metric) => (
            <div
              key={metric.label}
              className="glass-subtle rounded-2xl p-5 transition hover:border-blue-500/30"
            >
              <div className="font-display text-2xl font-bold tracking-tight text-white sm:text-3xl">
                {metric.value}
              </div>
              <div className="mt-1.5 text-sm font-medium text-slate-200">{metric.label}</div>
              <div className="mt-0.5 font-mono text-xs text-slate-400">{metric.detail}</div>
            </div>
          ))}
        </motion.div>

        {/* Split Editorial Layout */}
        <div className="grid grid-cols-1 items-start gap-12 lg:grid-cols-12">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.6 }}
            className="lg:col-span-5"
          >
            <span className="font-mono text-xs font-medium uppercase tracking-[0.22em] text-blue-400">
              01 // ABOUT ME
            </span>
            <h2 className="mt-3 font-display text-3xl font-bold tracking-tight text-white sm:text-5xl">
              Beyond the Data.
            </h2>

            <div className="glass-panel mt-8 overflow-hidden rounded-2xl p-5">
              <div className="flex items-center gap-4">
                <img
                  src={PERSONAL_INFO.portraitWebp}
                  alt="Bhanu Kiran profile thumbnail"
                  className="h-16 w-16 rounded-xl object-cover object-top ring-1 ring-white/15"
                />
                <div>
                  <h3 className="font-display text-lg font-semibold text-white">
                    {PERSONAL_INFO.name}
                  </h3>
                  <p className="text-sm text-blue-300">{PERSONAL_INFO.degree}</p>
                  <p className="text-xs text-slate-400">
                    {PERSONAL_INFO.college} · {PERSONAL_INFO.period}
                  </p>
                </div>
              </div>

              <div className="mt-5 space-y-2.5 border-t border-slate-800/80 pt-4 text-sm text-slate-300">
                <div className="flex items-center justify-between">
                  <span className="text-slate-400">Immediate Focus</span>
                  <span className="font-medium text-slate-100">Data Analyst Internship</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-slate-400">Long-Term Goal</span>
                  <span className="font-medium text-violet-300">{PERSONAL_INFO.careerGoal}</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-slate-400">Technical Community</span>
                  <span className="font-medium text-slate-100">DSPIRE Branch Club</span>
                </div>
              </div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="lg:col-span-7"
          >
            <div className="space-y-5 text-base leading-relaxed text-slate-300 sm:text-lg">
              <p>
                I am a B.Tech Data Science undergraduate at{" "}
                <span className="font-medium text-white">
                  Visakha Institute of Engineering and Technology (VIET)
                </span>{" "}
                for the <span className="font-medium text-white">2024–2028</span> batch, focused
                on building a disciplined foundation in data analysis and technology-driven
                problem-solving.
              </p>
              <p>
                What excites me most about Data Analytics is the craft of turning scattered raw
                inputs into clear structure that guides practical decision-making. Whether working
                with structured queries in SQL, foundational Python scripts, Power BI visuals, or
                building full-stack web interfaces with React and Node.js, I care about creating
                applications that are genuinely useful.
              </p>
              <p className="text-slate-400">
                Currently seeking a <span className="text-slate-200">Data Analyst internship or
                entry-level opportunity</span> to contribute, learn from real-world production teams,
                and grow steadily toward a long-term career as a{" "}
                <span className="text-blue-300">Data Engineer</span>.
              </p>
            </div>

            <div className="mt-10 grid grid-cols-1 gap-4 sm:grid-cols-2">
              {PILLARS.map((item) => {
                const Icon = item.icon;
                return (
                  <div
                    key={item.title}
                    className="glass-subtle group rounded-2xl p-5 transition duration-300 hover:border-blue-500/30 hover:bg-slate-900/70"
                  >
                    <div className="mb-3 inline-flex h-10 w-10 items-center justify-center rounded-xl border border-blue-500/20 bg-blue-500/10 text-blue-400 transition group-hover:border-blue-400/40">
                      <Icon className="h-5 w-5" />
                    </div>
                    <h3 className="font-display text-base font-semibold text-white">
                      {item.title}
                    </h3>
                    <p className="mt-1.5 text-sm leading-relaxed text-slate-400">
                      {item.description}
                    </p>
                  </div>
                );
              })}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
