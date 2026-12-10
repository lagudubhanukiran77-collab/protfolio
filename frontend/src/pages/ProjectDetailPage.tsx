import {
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  Database,
  ExternalLink,
  Layers,
  ShieldAlert,
} from "lucide-react";
import { useEffect } from "react";
import { Link, useParams } from "react-router-dom";
import Footer from "../components/Footer";
import Navbar from "../components/Navbar";
import { PROJECTS } from "../data/portfolioData";

export default function ProjectDetailPage() {
  const { slug } = useParams<{ slug: string }>();
  const projectIndex = PROJECTS.findIndex((p) => p.slug === slug);
  const project = projectIndex >= 0 ? PROJECTS[projectIndex] : null;

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "auto" });
  }, [slug]);

  if (!project) {
    return (
      <div className="flex min-h-screen flex-col bg-[#040711] text-slate-100">
        <Navbar />
        <main className="mx-auto flex max-w-3xl flex-1 flex-col items-center justify-center px-5 pt-28 text-center">
          <h1 className="font-display text-3xl font-bold text-white">Project Not Found</h1>
          <p className="mt-3 text-slate-400">
            The project case study you requested does not exist.
          </p>
          <Link
            to="/"
            className="mt-6 inline-flex items-center gap-2 rounded-xl bg-blue-600 px-5 py-3 text-sm font-semibold text-white"
          >
            <ArrowLeft className="h-4 w-4" />
            <span>Back to Portfolio</span>
          </Link>
        </main>
        <Footer />
      </div>
    );
  }

  const nextProject = PROJECTS[(projectIndex + 1) % PROJECTS.length];

  return (
    <div className="min-h-screen bg-[#040711] text-slate-100">
      <Navbar />

      <main className="mx-auto max-w-5xl px-5 pb-24 pt-28 sm:px-8 sm:pt-32">
        <Link
          to="/#projects"
          className="inline-flex items-center gap-2 text-sm font-medium text-slate-400 transition hover:text-blue-300"
        >
          <ArrowLeft className="h-4 w-4" />
          <span>Back to Featured Projects</span>
        </Link>

        <header className="mt-6">
          <div className="inline-flex items-center gap-2 rounded-full border border-blue-500/30 bg-blue-500/10 px-3.5 py-1 font-mono text-xs text-blue-200">
            <span>{project.category}</span>
          </div>
          <h1 className="mt-4 font-display text-4xl font-bold tracking-tight text-white sm:text-5xl">
            {project.title}
          </h1>
          <p className="mt-4 max-w-3xl text-lg leading-relaxed text-slate-300">
            {project.tagline}
          </p>

          <div className="mt-6 flex flex-wrap items-center gap-2.5">
            {project.technologies.map((tech) => (
              <span
                key={tech}
                className="rounded-lg border border-slate-700 bg-slate-900 px-3 py-1.5 font-mono text-xs text-slate-200"
              >
                {tech}
              </span>
            ))}
          </div>
        </header>

        {/* Project Visual */}
        <div className="glass-panel mt-10 overflow-hidden rounded-3xl p-2 sm:p-3">
          <div className="relative aspect-video overflow-hidden rounded-2xl bg-[#050814]">
            <picture>
              <source srcSet={project.image} type="image/webp" />
              <img
                src={project.imageFallback}
                alt={`${project.title} showcase artwork`}
                className="h-full w-full object-cover"
              />
            </picture>
          </div>
        </div>

        {/* Overview & Contributions */}
        <div className="mt-12 grid grid-cols-1 gap-8 lg:grid-cols-12">
          <section className="glass-panel rounded-3xl p-7 lg:col-span-7">
            <h2 className="font-display text-xl font-bold text-white">Project Overview</h2>
            <p className="mt-3 text-base leading-relaxed text-slate-300">{project.overview}</p>

            <h3 className="mt-7 font-display text-base font-semibold text-white">
              Scope &amp; Contributions
            </h3>
            <ul className="mt-3 space-y-2.5">
              {project.roleAndContributions.map((item) => (
                <li key={item} className="flex items-start gap-2.5 text-sm text-slate-300">
                  <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-blue-400" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </section>

          <aside className="glass-panel flex flex-col justify-between rounded-3xl p-7 lg:col-span-5">
            <div>
              <div className="flex items-center gap-2">
                <Database className="h-4 w-4 text-violet-400" />
                <h2 className="font-display text-lg font-bold text-white">
                  Technical Transparency
                </h2>
              </div>
              <dl className="mt-5 space-y-4 text-sm">
                <div>
                  <dt className="font-mono text-[11px] uppercase tracking-wider text-slate-400">
                    Dataset / Data Layer
                  </dt>
                  <dd className="mt-1 text-slate-200">{project.verificationDetails.dataset}</dd>
                </div>
                <div>
                  <dt className="font-mono text-[11px] uppercase tracking-wider text-slate-400">
                    Preprocessing / Validation
                  </dt>
                  <dd className="mt-1 text-slate-200">
                    {project.verificationDetails.preprocessing}
                  </dd>
                </div>
                <div>
                  <dt className="font-mono text-[11px] uppercase tracking-wider text-slate-400">
                    Model / Architecture
                  </dt>
                  <dd className="mt-1 text-slate-200">{project.verificationDetails.algorithm}</dd>
                </div>
                <div>
                  <dt className="font-mono text-[11px] uppercase tracking-wider text-slate-400">
                    Evaluation Status
                  </dt>
                  <dd className="mt-1 text-slate-200">
                    {project.verificationDetails.evaluationMetrics}
                  </dd>
                </div>
              </dl>
            </div>

            <div className="mt-6 border-t border-slate-800 pt-5">
              {project.isRepoPlaceholder && (
                <div className="mb-3 flex items-start gap-2 rounded-xl border border-amber-500/25 bg-amber-500/10 p-3 text-xs text-amber-200">
                  <ShieldAlert className="mt-0.5 h-4 w-4 shrink-0 text-amber-400" />
                  <span>{project.githubNote}</span>
                </div>
              )}
              <a
                href={project.githubUrl}
                target="_blank"
                rel="noreferrer noopener"
                className="inline-flex w-full items-center justify-center gap-2 rounded-xl border border-slate-700 bg-slate-900 px-4 py-3 text-sm font-medium text-white transition hover:border-blue-400/50"
              >
                <span>Open GitHub Profile</span>
                <ExternalLink className="h-4 w-4" />
              </a>
            </div>
          </aside>
        </div>

        {/* Architecture / Workflow Breakdown */}
        <section className="mt-10">
          <div className="mb-5 flex items-center gap-2">
            <Layers className="h-5 w-5 text-blue-400" />
            <h2 className="font-display text-2xl font-bold text-white">
              Pipeline &amp; System Architecture
            </h2>
          </div>
          <div className="grid grid-cols-1 gap-5 md:grid-cols-3">
            {project.workflowOrArchitecture.map((step) => (
              <div key={step.title} className="glass-subtle rounded-2xl p-6">
                <h3 className="font-display text-base font-semibold text-blue-300">
                  {step.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-300">{step.detail}</p>
              </div>
            ))}
          </div>
        </section>

        {/* Next Project Navigation */}
        <div className="mt-14 flex items-center justify-between border-t border-slate-800/80 pt-8">
          <Link
            to="/"
            className="inline-flex items-center gap-2 text-sm font-medium text-slate-400 hover:text-white"
          >
            <ArrowLeft className="h-4 w-4" />
            <span>Home</span>
          </Link>

          <Link
            to={`/projects/${nextProject.slug}`}
            className="inline-flex items-center gap-2 rounded-xl border border-blue-500/35 bg-blue-500/10 px-5 py-2.5 text-sm font-medium text-blue-200 transition hover:bg-blue-500/20"
          >
            <span>Next: {nextProject.title}</span>
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      </main>

      <Footer />
    </div>
  );
}
