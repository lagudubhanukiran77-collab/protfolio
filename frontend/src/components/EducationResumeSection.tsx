import { motion } from "framer-motion";
import {
  ArrowUpRight,
  Award,
  BookOpen,
  Download,
  FileText,
  GraduationCap,
  ShieldCheck,
} from "lucide-react";
import { Link } from "react-router-dom";
import { EDUCATION_AND_TRAINING } from "../data/portfolioData";

export default function EducationResumeSection() {
  return (
    <>
      {/* SECTION 7: EDUCATION & TRAINING */}
      <section id="education" className="relative py-24 sm:py-32">
        <div className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-slate-800 to-transparent" />

        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <div className="max-w-2xl">
            <span className="font-mono text-xs font-medium uppercase tracking-[0.22em] text-blue-400">
              06 // EDUCATION &amp; TRAINING
            </span>
            <h2 className="mt-3 font-display text-3xl font-bold tracking-tight text-white sm:text-5xl">
              Academic &amp; Technical Foundation
            </h2>
          </div>

          <div className="mt-12 grid grid-cols-1 gap-6 lg:grid-cols-2">
            {/* B.Tech Data Science */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.5 }}
              className="glass-panel rounded-3xl p-7 sm:p-8"
            >
              <div className="flex items-start justify-between gap-4">
                <div className="inline-flex h-12 w-12 items-center justify-center rounded-2xl border border-blue-500/30 bg-blue-500/10 text-blue-400">
                  <GraduationCap className="h-6 w-6" />
                </div>
                <span className="rounded-full border border-blue-500/25 bg-blue-500/10 px-3 py-1 font-mono text-xs text-blue-200">
                  {EDUCATION_AND_TRAINING.education.period}
                </span>
              </div>

              <h3 className="mt-5 font-display text-2xl font-bold text-white">
                {EDUCATION_AND_TRAINING.education.degree}
              </h3>
              <p className="mt-1 text-base font-medium text-blue-300">
                {EDUCATION_AND_TRAINING.education.institution}
              </p>
              <p className="mt-1 font-mono text-xs text-slate-400">
                {EDUCATION_AND_TRAINING.education.graduation}
              </p>

              <ul className="mt-6 space-y-2.5 border-t border-slate-800/80 pt-5">
                {EDUCATION_AND_TRAINING.education.focusAreas.map((area) => (
                  <li key={area} className="flex items-center gap-2.5 text-sm text-slate-300">
                    <span className="h-1.5 w-1.5 rounded-full bg-blue-400" />
                    <span>{area}</span>
                  </li>
                ))}
              </ul>
            </motion.div>

            {/* MSME Training & Credentials Showcase */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.5, delay: 0.08 }}
              className="glass-panel flex flex-col justify-between rounded-3xl p-7 sm:p-8"
            >
              <div>
                <div className="flex items-start justify-between gap-4">
                  <div className="inline-flex h-12 w-12 items-center justify-center rounded-2xl border border-violet-500/30 bg-violet-500/10 text-violet-400">
                    <BookOpen className="h-6 w-6" />
                  </div>
                  <span className="rounded-full border border-violet-500/25 bg-violet-500/10 px-3 py-1 font-mono text-xs text-violet-200">
                    Verified Training
                  </span>
                </div>

                <h3 className="mt-5 font-display text-2xl font-bold text-white">
                  {EDUCATION_AND_TRAINING.training.program}
                </h3>
                <p className="mt-2.5 text-sm leading-relaxed text-slate-300">
                  {EDUCATION_AND_TRAINING.training.summary}
                </p>

                <ul className="mt-5 space-y-2.5">
                  {EDUCATION_AND_TRAINING.training.highlights.map((hl) => (
                    <li key={hl} className="flex items-center gap-2.5 text-sm text-slate-300">
                      <span className="h-1.5 w-1.5 rounded-full bg-violet-400" />
                      <span>{hl}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Clean Certificates Gallery Card */}
              <div className="mt-7 rounded-2xl border border-slate-800/80 bg-[#060A16]/85 p-4">
                <div className="flex items-center justify-between gap-2">
                  <div className="flex items-center gap-2">
                    <Award className="h-4 w-4 text-blue-400" />
                    <span className="font-mono text-xs font-medium text-slate-200">
                      Credentials &amp; Certificate Gallery
                    </span>
                  </div>
                  <span className="font-mono text-[10px] uppercase tracking-wider text-slate-500">
                    Authentic Only
                  </span>
                </div>
                <p className="mt-2 text-xs leading-relaxed text-slate-400">
                  MSME Web Development Training documented above. Additional official certificate
                  scans can be uploaded directly without fabricating sample credentials.
                </p>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* SECTION 8: RESUME */}
      <section id="resume" className="relative py-24 sm:py-32">
        <div className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-slate-800 to-transparent" />

        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.55 }}
            className="glass-panel relative overflow-hidden rounded-3xl p-7 sm:p-12"
          >
            <div className="pointer-events-none absolute -right-24 -top-24 h-72 w-72 rounded-full bg-blue-600/15 blur-[100px]" />

            <div className="relative grid grid-cols-1 items-center gap-10 lg:grid-cols-12">
              <div className="lg:col-span-7">
                <span className="font-mono text-xs font-medium uppercase tracking-[0.22em] text-blue-400">
                  07 // CURRICULUM VITAE
                </span>
                <h2 className="mt-3 font-display text-3xl font-bold tracking-tight text-white sm:text-5xl">
                  Resume &amp; Profile Summary
                </h2>
                <p className="mt-4 max-w-2xl text-base leading-relaxed text-slate-300">
                  Formatted directly from verified academic, training, and project records — ready
                  for Data Analyst internship and entry-level screening in both ATS-friendly PDF
                  and editable Word (DOCX) formats.
                </p>

                <div className="mt-8 flex flex-wrap items-center gap-3">
                  <a
                    href="/api/resume/pdf"
                    download="Bhanu_Kiran_Resume.pdf"
                    className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-blue-600 to-violet-600 px-5 py-3 text-sm font-semibold text-white shadow-accent transition hover:brightness-110"
                  >
                    <Download className="h-4 w-4" />
                    <span>Download Resume PDF</span>
                  </a>

                  <a
                    href="/api/resume/docx"
                    download="Bhanu_Kiran_Resume.docx"
                    className="inline-flex items-center gap-2 rounded-xl border border-slate-700 bg-slate-900/90 px-4 py-3 text-sm font-medium text-slate-100 transition hover:border-blue-400/50 hover:bg-slate-800"
                  >
                    <FileText className="h-4 w-4 text-blue-400" />
                    <span>Download Resume DOCX</span>
                  </a>

                  <Link
                    to="/resume"
                    className="inline-flex items-center gap-1.5 rounded-xl border border-slate-800 bg-white/[0.03] px-4 py-3 text-sm font-medium text-slate-300 transition hover:text-white"
                  >
                    <span>Interactive Preview</span>
                    <ArrowUpRight className="h-4 w-4" />
                  </Link>
                </div>
              </div>

              {/* Clean Mini Resume Snapshot Card */}
              <div className="lg:col-span-5">
                <div className="rounded-2xl border border-slate-700/70 bg-[#050814]/95 p-6 shadow-2xl">
                  <div className="flex items-center justify-between border-b border-slate-800 pb-4">
                    <div>
                      <p className="font-display text-lg font-bold text-white">BHANU KIRAN</p>
                      <p className="font-mono text-[11px] text-blue-300">
                        DATA ANALYST | FRESHER / INTERNSHIP
                      </p>
                    </div>
                    <ShieldCheck className="h-5 w-5 text-emerald-400" />
                  </div>

                  <div className="mt-4 space-y-3 text-xs text-slate-300">
                    <div>
                      <span className="font-mono text-[10px] uppercase tracking-wider text-slate-500">
                        Degree
                      </span>
                      <p className="mt-0.5 text-slate-200">
                        B.Tech Data Science · VIET (2024–2028)
                      </p>
                    </div>
                    <div>
                      <span className="font-mono text-[10px] uppercase tracking-wider text-slate-500">
                        Core Stack
                      </span>
                      <p className="mt-0.5 text-slate-200">
                        Python (Basic), SQL (Foundational), Power BI (Basic), HTML/CSS/JS,
                        React.js, Node.js, MongoDB
                      </p>
                    </div>
                    <div>
                      <span className="font-mono text-[10px] uppercase tracking-wider text-slate-500">
                        Included Sections
                      </span>
                      <p className="mt-0.5 text-slate-400">
                        Summary · Technical Skills · 3 Projects · DSPIRE &amp; Hackathons ·
                        Education · MSME Training
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </section>
    </>
  );
}
