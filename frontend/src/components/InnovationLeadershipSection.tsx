import { motion } from "framer-motion";
import { Award, CheckCircle2, Sprout, Users } from "lucide-react";
import { INNOVATIONS, LEADERSHIP_DSPIRE } from "../data/portfolioData";

export default function InnovationLeadershipSection() {
  return (
    <>
      {/* SECTION 5: HACKATHONS & INNOVATION */}
      <section id="innovation" className="relative py-24 sm:py-32">
        <div className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-slate-800 to-transparent" />

        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <div className="max-w-2xl">
            <span className="font-mono text-xs font-medium uppercase tracking-[0.22em] text-blue-400">
              04 // HACKATHONS &amp; INNOVATION
            </span>
            <h2 className="mt-3 font-display text-3xl font-bold tracking-tight text-white sm:text-5xl">
              Applied Problem Exploration
            </h2>
            <p className="mt-3 text-base text-slate-400">
              Collaborative hackathon sprints and concept design applying AI and structured thinking
              to domain challenges — documented transparently without unverified award claims.
            </p>
          </div>

          <div className="mt-12 space-y-8">
            {INNOVATIONS.map((item) => (
              <motion.div
                key={item.id}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.55 }}
                className="glass-panel grid grid-cols-1 overflow-hidden rounded-3xl lg:grid-cols-12"
              >
                <div className="relative aspect-video lg:col-span-5 lg:aspect-auto">
                  <img
                    src={item.image}
                    alt={`${item.title} geospatial data visualization`}
                    loading="lazy"
                    className="h-full w-full object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-r from-transparent via-transparent to-[#090F22]/85 hidden lg:block" />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#090F22] via-transparent to-transparent lg:hidden" />
                  <div className="absolute left-5 top-5 inline-flex items-center gap-2 rounded-full border border-cyan-400/30 bg-[#040711]/80 px-3 py-1 backdrop-blur-md">
                    <Sprout className="h-3.5 w-3.5 text-cyan-400" />
                    <span className="font-mono text-[11px] text-cyan-200">{item.status}</span>
                  </div>
                </div>

                <div className="p-6 sm:p-8 lg:col-span-7 lg:p-10">
                  <div className="font-mono text-xs uppercase tracking-wider text-violet-300">
                    {item.event}
                  </div>
                  <h3 className="mt-2 font-display text-2xl font-bold text-white sm:text-3xl">
                    {item.title}
                  </h3>
                  <p className="mt-1 text-sm font-medium text-blue-300">{item.focus}</p>

                  <div className="mt-5 rounded-2xl border border-slate-800/80 bg-[#060A16]/75 p-4">
                    <span className="block font-mono text-[11px] uppercase tracking-wider text-slate-400">
                      Problem Statement
                    </span>
                    <p className="mt-1.5 text-sm leading-relaxed text-slate-300">
                      {item.problemStatement}
                    </p>
                  </div>

                  <div className="mt-5">
                    <span className="block font-mono text-[11px] uppercase tracking-wider text-slate-400">
                      Involvement &amp; Contribution
                    </span>
                    <ul className="mt-2.5 space-y-2">
                      {item.contribution.map((point) => (
                        <li
                          key={point}
                          className="flex items-start gap-2.5 text-sm text-slate-300"
                        >
                          <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-blue-400" />
                          <span>{point}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="mt-6 flex flex-wrap gap-2">
                    {item.tags.map((tag) => (
                      <span
                        key={tag}
                        className="rounded-lg border border-slate-700/70 bg-slate-900/90 px-2.5 py-1 font-mono text-[11px] text-slate-300"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* SECTION 6: LEADERSHIP — BUILDING BEYOND MYSELF */}
      <section id="leadership" className="relative py-24 sm:py-32">
        <div className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-slate-800 to-transparent" />

        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-center">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.55 }}
              className="lg:col-span-5"
            >
              <span className="font-mono text-xs font-medium uppercase tracking-[0.22em] text-violet-400">
                05 // LEADERSHIP &amp; COMMUNITY
              </span>
              <h2 className="mt-3 font-display text-3xl font-bold tracking-tight text-white sm:text-5xl">
                {LEADERSHIP_DSPIRE.headline}
              </h2>
              <div className="mt-5 inline-flex items-center gap-2 rounded-xl border border-violet-500/30 bg-violet-500/10 px-4 py-2">
                <Users className="h-4 w-4 text-violet-300" />
                <span className="font-display text-sm font-semibold text-violet-100">
                  {LEADERSHIP_DSPIRE.clubName} — {LEADERSHIP_DSPIRE.subtitle}
                </span>
              </div>
              <p className="mt-5 text-base leading-relaxed text-slate-300">
                {LEADERSHIP_DSPIRE.description}
              </p>

              <div className="mt-6 flex items-center gap-3 rounded-2xl border border-slate-800 bg-slate-900/60 p-4">
                <Award className="h-5 w-5 shrink-0 text-blue-400" />
                <p className="text-xs leading-relaxed text-slate-400">
                  Focused on peer accountability, technical participation, and building an inclusive
                  student community around real engineering curiosity.
                </p>
              </div>
            </motion.div>

            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:col-span-7">
              {LEADERSHIP_DSPIRE.pillars.map((pillar, index) => (
                <motion.div
                  key={pillar.title}
                  initial={{ opacity: 0, y: 18 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{ duration: 0.45, delay: index * 0.06 }}
                  className="glass-panel rounded-2xl p-6 transition hover:border-violet-500/35"
                >
                  <span className="font-mono text-xs text-violet-400">0{index + 1}</span>
                  <h3 className="mt-2 font-display text-lg font-semibold text-white">
                    {pillar.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-slate-400">{pillar.detail}</p>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
