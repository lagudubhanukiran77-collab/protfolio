import { motion, useMotionValue, useSpring, useTransform } from "framer-motion";
import { ArrowDownRight, Download, Mail, Sparkles } from "lucide-react";
import { lazy, type MouseEvent, Suspense } from "react";
import { PERSONAL_INFO } from "../data/portfolioData";

const HeroCanvas = lazy(() => import("./HeroCanvas"));

export default function HeroSection() {
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);

  const smoothX = useSpring(mouseX, { stiffness: 120, damping: 22 });
  const smoothY = useSpring(mouseY, { stiffness: 120, damping: 22 });

  const rotateY = useTransform(smoothX, [-0.5, 0.5], [-5, 5]);
  const rotateX = useTransform(smoothY, [-0.5, 0.5], [5, -5]);

  const handleCardMove = (e: MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    mouseX.set((e.clientX - rect.left) / rect.width - 0.5);
    mouseY.set((e.clientY - rect.top) / rect.height - 0.5);
  };

  const handleCardLeave = () => {
    mouseX.set(0);
    mouseY.set(0);
  };

  return (
    <section
      id="hero"
      className="relative flex min-h-screen items-center overflow-hidden bg-[#040711] pt-24 pb-16 sm:pt-28 lg:pb-20"
    >
      {/* Background Video + Static Fallback Poster */}
      <div className="pointer-events-none absolute inset-0 z-0 overflow-hidden" aria-hidden="true">
        <video
          autoPlay
          loop
          muted
          playsInline
          preload="metadata"
          poster={PERSONAL_INFO.heroPosterWebp}
          className="h-full w-full object-cover opacity-55"
        >
          <source src={PERSONAL_INFO.heroVideo} type="video/mp4" />
        </video>
        <img
          src={PERSONAL_INFO.heroPosterWebp}
          alt=""
          className="hidden"
          loading="eager"
        />
        {/* Legibility & midnight atmosphere scrim */}
        <div className="absolute inset-0 bg-gradient-to-r from-[#040711] via-[#040711]/88 to-[#040711]/55" />
        <div className="absolute inset-0 bg-gradient-to-t from-[#040711] via-transparent to-[#040711]/70" />
        <div className="absolute -top-36 right-1/4 h-96 w-96 rounded-full bg-blue-600/10 blur-[130px]" />
        <div className="absolute bottom-0 right-12 h-80 w-80 rounded-full bg-violet-600/10 blur-[130px]" />
      </div>

      {/* Subtle 3D Particle Lattice */}
      <Suspense fallback={null}>
        <HeroCanvas />
      </Suspense>

      <div className="relative z-10 mx-auto grid w-full max-w-7xl grid-cols-1 items-center gap-12 px-5 sm:px-8 lg:grid-cols-12 lg:gap-10">
        {/* Left Editorial Column */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
          className="lg:col-span-7"
        >
          <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-blue-500/25 bg-blue-500/10 px-3.5 py-1.5 backdrop-blur-md">
            <span className="h-1.5 w-1.5 rounded-full bg-blue-400" />
            <span className="font-mono text-xs font-medium tracking-[0.2em] text-blue-200 uppercase">
              HELLO, I&apos;M
            </span>
          </div>

          <h1 className="font-display text-4xl font-bold tracking-tight text-white sm:text-6xl lg:text-[4.25rem] lg:leading-[1.04]">
            BHANU{" "}
            <span className="text-gradient-accent">KIRAN</span>
          </h1>

          <p className="mt-4 font-display text-lg font-medium tracking-wide text-slate-200 sm:text-2xl">
            {PERSONAL_INFO.title}
          </p>

          <p className="mt-5 max-w-xl text-base leading-relaxed text-slate-300/90 sm:text-lg">
            &ldquo;{PERSONAL_INFO.heroTagline}&rdquo;
          </p>

          {/* Action Buttons */}
          <div className="mt-8 flex flex-wrap items-center gap-3.5">
            <a
              href="#projects"
              className="group inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-blue-600 to-violet-600 px-6 py-3.5 text-sm font-semibold text-white shadow-accent transition duration-300 hover:brightness-110 focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-400"
            >
              <span>Explore My Work</span>
              <ArrowDownRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:translate-y-0.5" />
            </a>

            <a
              href="/api/resume/pdf"
              download="Bhanu_Kiran_Resume.pdf"
              className="inline-flex items-center gap-2 rounded-xl border border-slate-700/80 bg-slate-900/75 px-5 py-3.5 text-sm font-medium text-slate-100 backdrop-blur-md transition hover:border-blue-400/50 hover:bg-slate-800/90 focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-400"
            >
              <Download className="h-4 w-4 text-blue-400" />
              <span>Download Resume</span>
            </a>

            <a
              href="#contact"
              className="inline-flex items-center gap-2 rounded-xl border border-slate-800 bg-white/[0.03] px-5 py-3.5 text-sm font-medium text-slate-200 transition hover:border-violet-400/40 hover:bg-white/[0.06] focus:outline-none focus-visible:ring-2 focus-visible:ring-violet-400"
            >
              <Mail className="h-4 w-4 text-violet-400" />
              <span>Contact Me</span>
            </a>
          </div>

          {/* Grounded Status Metadata */}
          <div className="mt-10 grid max-w-xl grid-cols-1 gap-3 border-t border-slate-800/80 pt-6 sm:grid-cols-3">
            <div>
              <span className="block font-mono text-[11px] uppercase tracking-wider text-slate-500">
                Education
              </span>
              <span className="mt-1 block text-sm font-medium text-slate-200">
                B.Tech Data Science
              </span>
            </div>
            <div>
              <span className="block font-mono text-[11px] uppercase tracking-wider text-slate-500">
                Institution
              </span>
              <span className="mt-1 block text-sm font-medium text-slate-200">
                VIET · 2024–2028
              </span>
            </div>
            <div>
              <span className="block font-mono text-[11px] uppercase tracking-wider text-slate-500">
                Target Trajectory
              </span>
              <span className="mt-1 block text-sm font-medium text-blue-300">
                Data Engineer
              </span>
            </div>
          </div>
        </motion.div>

        {/* Right Portrait Composition with 3D Tilt Depth */}
        <motion.div
          initial={{ opacity: 0, scale: 0.96, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.12, ease: [0.22, 1, 0.36, 1] }}
          className="lg:col-span-5"
        >
          <div
            onMouseMove={handleCardMove}
            onMouseLeave={handleCardLeave}
            style={{ perspective: 1000 }}
            className="mx-auto max-w-md lg:max-w-none"
          >
            <motion.div
              style={{ rotateX, rotateY, transformStyle: "preserve-3d" }}
              className="glass-panel relative overflow-hidden rounded-3xl p-3 sm:p-4"
            >
              {/* Restrained specular top edge */}
              <div className="pointer-events-none absolute inset-x-8 top-0 h-px bg-gradient-to-r from-transparent via-blue-400/60 to-transparent" />

              <div className="relative aspect-[4/4.3] overflow-hidden rounded-2xl bg-[#070B18]">
                <picture>
                  <source srcSet={PERSONAL_INFO.portraitWebp} type="image/webp" />
                  <img
                    src={PERSONAL_INFO.portraitJpg}
                    alt="Portrait of Bhanu Kiran, B.Tech Data Science student and aspiring Data Analyst"
                    className="h-full w-full object-cover object-top transition duration-700 hover:scale-[1.02]"
                  />
                </picture>

                {/* Soft studio edge vignette harmonizing the light backdrop into dark obsidian */}
                <div
                  className="pointer-events-none absolute inset-0"
                  style={{
                    background:
                      "radial-gradient(ellipse 66% 70% at 50% 42%, transparent 46%, rgba(4, 7, 17, 0.78) 100%)",
                  }}
                />
                <div className="pointer-events-none absolute inset-x-0 top-0 h-20 bg-gradient-to-b from-[#040711]/55 to-transparent" />
                <div className="pointer-events-none absolute inset-x-0 bottom-0 h-32 bg-gradient-to-t from-[#040711] via-[#040711]/70 to-transparent" />

                {/* Clean bottom credential caption inside glass bezel */}
                <div className="absolute inset-x-4 bottom-4 flex items-end justify-between gap-3">
                  <div>
                    <p className="font-display text-base font-semibold text-white">
                      Bhanu Kiran
                    </p>
                    <p className="text-xs text-slate-300">
                      Aspiring Data Analyst · VIET
                    </p>
                  </div>
                  <div className="inline-flex items-center gap-1.5 rounded-full border border-blue-400/30 bg-[#070B18]/85 px-3 py-1 backdrop-blur-md">
                    <Sparkles className="h-3 w-3 text-blue-400" />
                    <span className="font-mono text-[11px] text-blue-200">
                      Open to Internships
                    </span>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
