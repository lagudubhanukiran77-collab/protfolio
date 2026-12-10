import { ArrowLeft, Download, ExternalLink, FileText, Mail, Phone } from "lucide-react";
import { useEffect } from "react";
import { Link } from "react-router-dom";
import Footer from "../components/Footer";
import Navbar from "../components/Navbar";
import { PERSONAL_INFO } from "../data/portfolioData";

export default function ResumePage() {
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "auto" });
  }, []);

  return (
    <div className="min-h-screen bg-[#040711] text-slate-100">
      <Navbar />

      <main className="mx-auto max-w-4xl px-5 pb-24 pt-28 sm:px-8 sm:pt-32">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <Link
            to="/#resume"
            className="inline-flex items-center gap-2 text-sm font-medium text-slate-400 transition hover:text-blue-300"
          >
            <ArrowLeft className="h-4 w-4" />
            <span>Back to Portfolio</span>
          </Link>

          <div className="flex flex-wrap items-center gap-3">
            <a
              href="/api/resume/pdf"
              download="Bhanu_Kiran_Resume.pdf"
              className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-blue-600 to-violet-600 px-4 py-2.5 text-sm font-semibold text-white shadow-accent transition hover:brightness-110"
            >
              <Download className="h-4 w-4" />
              <span>Download PDF</span>
            </a>
            <a
              href="/api/resume/docx"
              download="Bhanu_Kiran_Resume.docx"
              className="inline-flex items-center gap-2 rounded-xl border border-slate-700 bg-slate-900 px-4 py-2.5 text-sm font-medium text-slate-200 transition hover:border-blue-400/50"
            >
              <FileText className="h-4 w-4 text-blue-400" />
              <span>Download DOCX</span>
            </a>
          </div>
        </div>

        {/* Clean Structured Resume Document Card */}
        <article className="glass-panel mt-8 rounded-3xl p-7 sm:p-12">
          <header className="border-b border-slate-800 pb-6">
            <h1 className="font-display text-3xl font-bold tracking-wide text-white sm:text-4xl">
              BHANU KIRAN
            </h1>
            <p className="mt-1 font-mono text-xs font-medium tracking-widest text-blue-400">
              DATA ANALYST | FRESHER / INTERNSHIP · B.TECH DATA SCIENCE (2024–2028)
            </p>
            <div className="mt-4 flex flex-wrap items-center gap-4 text-sm text-slate-300">
              <a
                href="tel:+919502116787"
                className="inline-flex items-center gap-1.5 hover:text-white"
              >
                <Phone className="h-3.5 w-3.5 text-slate-400" />
                <span>{PERSONAL_INFO.phone}</span>
              </a>
              <a
                href={`mailto:${PERSONAL_INFO.email}`}
                className="inline-flex items-center gap-1.5 hover:text-white"
              >
                <Mail className="h-3.5 w-3.5 text-slate-400" />
                <span>{PERSONAL_INFO.email}</span>
              </a>
              <a
                href={PERSONAL_INFO.linkedin}
                target="_blank"
                rel="noreferrer noopener"
                className="inline-flex items-center gap-1 text-blue-300 hover:text-blue-200"
              >
                <span>LinkedIn</span>
                <ExternalLink className="h-3 w-3" />
              </a>
              <a
                href={PERSONAL_INFO.github}
                target="_blank"
                rel="noreferrer noopener"
                className="inline-flex items-center gap-1 text-blue-300 hover:text-blue-200"
              >
                <span>GitHub</span>
                <ExternalLink className="h-3 w-3" />
              </a>
            </div>
          </header>

          <section className="mt-7">
            <h2 className="font-mono text-xs font-semibold uppercase tracking-[0.2em] text-blue-400">
              Professional Summary
            </h2>
            <p className="mt-2.5 text-sm leading-relaxed text-slate-300 sm:text-base">
              B.Tech Data Science student seeking a Data Analyst internship or entry-level
              opportunity, with a long-term goal in Data Engineering. Building foundational skills
              in Python, SQL and Power BI, with project exposure in data-driven problem solving and
              application development. Interested in preparing, analyzing and presenting information
              to support practical decisions.
            </p>
          </section>

          <section className="mt-7">
            <h2 className="font-mono text-xs font-semibold uppercase tracking-[0.2em] text-blue-400">
              Technical Skills
            </h2>
            <div className="mt-3 grid grid-cols-1 gap-2.5 text-sm text-slate-300 sm:grid-cols-2">
              <div className="rounded-xl border border-slate-800/80 bg-[#060A16]/75 p-3.5">
                <strong className="text-white">Programming &amp; Querying:</strong> Python (Basic),
                SQL (Foundational)
              </div>
              <div className="rounded-xl border border-slate-800/80 bg-[#060A16]/75 p-3.5">
                <strong className="text-white">Visualization:</strong> Power BI (Basic)
              </div>
              <div className="rounded-xl border border-slate-800/80 bg-[#060A16]/75 p-3.5">
                <strong className="text-white">Web Technologies:</strong> HTML, CSS, JavaScript
              </div>
              <div className="rounded-xl border border-slate-800/80 bg-[#060A16]/75 p-3.5">
                <strong className="text-white">Development &amp; DB:</strong> React.js, Node.js,
                MongoDB
              </div>
            </div>
          </section>

          <section className="mt-7">
            <h2 className="font-mono text-xs font-semibold uppercase tracking-[0.2em] text-blue-400">
              Projects
            </h2>
            <div className="mt-3 space-y-4 text-sm text-slate-300">
              <div>
                <h3 className="font-display text-base font-semibold text-white">
                  Cancer Prediction Project
                </h3>
                <p className="mt-1">
                  Worked on a cancer-prediction use case focused on applying data-driven techniques
                  to a healthcare problem. Specific dataset, algorithm, and evaluation metrics
                  documented for formal verification.
                </p>
              </div>
              <div>
                <h3 className="font-display text-base font-semibold text-white">
                  DataSphere – AI-Powered College Department Management Platform
                </h3>
                <p className="mt-1">
                  Contributed to planning/development of a department-focused platform for
                  organizing academic information and student-facing services (React.js, Node.js,
                  MongoDB Atlas).
                </p>
              </div>
              <div>
                <h3 className="font-display text-base font-semibold text-white">
                  Course Hub – Learning Resources Platform
                </h3>
                <p className="mt-1">
                  Worked on a learning platform concept to organize educational resources and
                  provide information about mentor guidance, subscriptions, certificates and career
                  roles (HTML, CSS, JavaScript).
                </p>
              </div>
            </div>
          </section>

          <section className="mt-7">
            <h2 className="font-mono text-xs font-semibold uppercase tracking-[0.2em] text-blue-400">
              Leadership &amp; Hackathons
            </h2>
            <ul className="mt-2.5 list-disc space-y-2 pl-5 text-sm text-slate-300">
              <li>
                <strong className="text-white">DSPIRE – Data Science Branch Club:</strong>{" "}
                Leadership involvement in student technical activities and coordination.
              </li>
              <li>
                <strong className="text-white">HackWithAditya / AGRI-MIND:</strong> Hackathon and
                project exposure on an AI-enabled agriculture concept focused on supporting multiple
                crops and Indian languages.
              </li>
            </ul>
          </section>

          <section className="mt-7 grid grid-cols-1 gap-6 border-t border-slate-800 pt-6 sm:grid-cols-2">
            <div>
              <h2 className="font-mono text-xs font-semibold uppercase tracking-[0.2em] text-blue-400">
                Education
              </h2>
              <p className="mt-2 text-sm font-semibold text-white">
                B.Tech, Data Science — Visakha Institute of Engineering and Technology (VIET)
              </p>
              <p className="mt-1 text-xs text-slate-400">
                2024–2028 · Expected Graduation: 2028
              </p>
            </div>
            <div>
              <h2 className="font-mono text-xs font-semibold uppercase tracking-[0.2em] text-blue-400">
                Training
              </h2>
              <p className="mt-2 text-sm font-semibold text-white">
                MSME Web Development Training
              </p>
              <p className="mt-1 text-xs text-slate-400">
                Practical exposure to web technologies and AI tools.
              </p>
            </div>
          </section>
        </article>
      </main>

      <Footer />
    </div>
  );
}
