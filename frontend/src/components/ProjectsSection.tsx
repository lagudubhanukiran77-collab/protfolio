import { motion } from "framer-motion";
import { ArrowUpRight, ExternalLink, ShieldCheck } from "lucide-react";
import { Link } from "react-router-dom";
import { PROJECTS } from "../data/portfolioData";

export default function ProjectsSection() {
  return (
    <section id="projects" className="relative py-24 sm:py-32">
      <div className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-slate-800 to-transparent" />

      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <div className="max-w-2xl">
          <span className="font-mono text-xs font-medium uppercase tracking-[0.22em] text-blue-400">
            03 // FEATURED WORK
          </span>
          <h2 className="mt-3 font-display text-3xl font-bold tracking-tight text-white sm:text-5xl">
            Selected Projects &amp; Systems
          </h2>
          <p className="mt-3 text-base text-slate-400">
            Click any project to inspect its dedicated case study, technical architecture,
            preprocessing workflow, and verified scope.
          </p>
        </div>

        <div className="mt-12 grid grid-cols-1 gap-7 lg:grid-cols-3">
          {PROJECTS.map((project, idx) => (
            <motion.article
              key={project.slug}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.5, delay: idx * 0.08 }}
              className="glass-panel group flex flex-col overflow-hidden rounded-3xl transition duration-300 hover:-translate-y-1 hover:border-blue-500/40"
            >
              {/* Visual Header */}
              <Link
                to={`/projects/${project.slug}`}
                className="relative block aspect-video overflow-hidden bg-[#060914]"
              >
                <picture>
                  <source srcSet={project.image} type="image/webp" />
                  <img
                    src={project.imageFallback}
                    alt={`${project.title} abstract visualization`}
                    loading="lazy"
                    className="h-full w-full object-cover transition duration-700 group-hover:scale-105"
                  />
                </picture>
                <div className="absolute inset-0 bg-gradient-to-t from-[#080C1A] via-transparent to-black/20" />
                <div className="absolute left-4 top-4 rounded-full border border-white/15 bg-[#040711]/75 px-3 py-1 font-mono text-[10px] uppercase tracking-wider text-slate-200 backdrop-blur-md">
                  {project.category}
                </div>
              </Link>

              {/* Card Body */}
              <div className="flex flex-1 flex-col justify-between p-6">
                <div>
                  <div className="flex items-center gap-2 font-mono text-[11px] text-blue-300">
                    <ShieldCheck className="h-3.5 w-3.5 shrink-0 text-blue-400" />
                    <span>{project.statusLabel}</span>
                  </div>

                  <h3 className="mt-2.5 font-display text-2xl font-bold text-white">
                    <Link
                      to={`/projects/${project.slug}`}
                      className="transition hover:text-blue-300"
                    >
                      {project.title}
                    </Link>
                  </h3>

                  <p className="mt-2.5 text-sm leading-relaxed text-slate-300/90">
                    {project.summary}
                  </p>

                  <div className="mt-5 flex flex-wrap gap-2">
                    {project.technologies.map((tech) => (
                      <span
                        key={tech}
                        className="rounded-lg border border-slate-700/70 bg-slate-900/90 px-2.5 py-1 font-mono text-[11px] text-slate-300"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="mt-7 flex items-center justify-between border-t border-slate-800/80 pt-4">
                  <Link
                    to={`/projects/${project.slug}`}
                    className="inline-flex items-center gap-1.5 text-sm font-semibold text-blue-400 transition hover:text-blue-300"
                  >
                    <span>Explore Case Study</span>
                    <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                  </Link>

                  <a
                    href={project.githubUrl}
                    target="_blank"
                    rel="noreferrer noopener"
                    title={project.githubNote}
                    className="inline-flex items-center gap-1 text-xs font-medium text-slate-400 transition hover:text-slate-200"
                  >
                    <span>GitHub</span>
                    <ExternalLink className="h-3 w-3" />
                  </a>
                </div>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
