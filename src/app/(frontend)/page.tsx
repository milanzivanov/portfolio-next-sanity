import Link from "next/link";
import { LuChevronRight } from "react-icons/lu";
import { ProjectBanner } from "@/components/ProjectBanner";
import { sanityFetch } from "@/sanity/lib/live";
import { PROJECTS_QUERY } from "@/sanity/lib/queries";
import RevealOnScroll from "@/components/RevealOnScroll";

export default async function HomePage() {
  const { data: projects } = await sanityFetch({
    query: PROJECTS_QUERY
  });

  return (
    <>
      {/* ── HERO ── vibrant gradient, white text, DESIGN.md style */}
      <div
        id="hero"
        className="relative flex flex-col min-h-dvh scroll-mt-20 bg-[linear-gradient(135deg,#4f46e5_0%,#7c3aed_30%,#9333ea_60%,#4f46e5_100%)] dark:bg-[linear-gradient(135deg,#0f0a1e_0%,#1a0a2e_30%,#150520_60%,#0f0a1e_100%)]"
      >
        {/* hero content */}
        <div className="relative z-10 flex-1 flex flex-col items-center justify-center text-center px-6 pt-24 pb-12 md:py-16">
          {/* monospace label — DESIGN.md: uppercase, positive tracking */}
          <p className="label-mono text-white/80 mb-6">
            Frontend Developer &amp; AI Enthusiast
          </p>

          {/* display heading — fluid responsive sizing */}
          <h1 className="max-w-4xl mx-auto w-full">
            <span className="font-display block font-bold text-white leading-[1.0] tracking-tight text-4xl sm:text-5xl md:text-6xl xl:text-8xl">
              Ideas into
              <br />
              interfaces.
            </span>
            <span className="font-display block font-bold text-white leading-[1.1] mt-2 tracking-tight text-2xl sm:text-3xl md:text-4xl xl:text-6xl">
              Code into experience.
            </span>
          </h1>

          {/* CTA — DESIGN.md: white pill on gradient, black text */}
          <div className="mt-10 flex flex-wrap items-center justify-center gap-3">
            <Link
              href="#portfolio"
              className="rounded-full inline-flex items-center gap-2 bg-white text-black hover:opacity-90 transition-opacity duration-200 py-3 px-7 font-medium focus-visible:outline-dashed focus-visible:outline-2 focus-visible:outline-offset-3 focus-visible:outline-white"
            >
              View My Work
              <LuChevronRight className="w-4 h-4" aria-hidden="true" />
            </Link>

            <Link
              href="#contact"
              className="rounded-full inline-flex items-center bg-white/16 backdrop-blur text-white hover:bg-white/25 transition-colors duration-200 py-3 px-7 font-medium focus-dashed"
            >
              Get in Touch
            </Link>
          </div>
        </div>
      </div>

      {/* bio strip */}
      <div className="bg-white dark:bg-black border-t border-black/8 dark:border-white/8">
        <div className="max-w-5xl mx-auto py-8 px-6">
          <p className="label-mono text-black/65 dark:text-white/65 text-center mb-3">
            Short intro
          </p>
          <p className="max-w-3xl mx-auto text-center text-base tracking-body text-black/75 dark:text-white/75 leading-relaxed">
            Hi, I&apos;m{" "}
            <strong className="font-semibold text-black dark:text-white">
              Milan - a Graphic Engineer and UI Developer
            </strong>{" "}
            focused on building high-precision digital experiences. I specialize
            in bridging the gap between complex design systems and clean,
            efficient code, powered by an AI-assisted workflow. 🚀
          </p>
        </div>
      </div>

      {/* ── PORTFOLIO ── clean white/black, gallery-like */}
      <section
        id="portfolio"
        className="w-full bg-white dark:bg-black scroll-mt-20 border-t border-black/8 dark:border-white/8"
      >
        <div className="max-w-5xl md:max-w-3xl xl:max-w-5xl mx-auto px-6 md:px-10 py-20">
          {/* section label — DESIGN.md: monospace uppercase */}
          <div className="mb-12 text-center">
            <p className="label-mono text-black/65 dark:text-white/65 mb-4">
              Selected Work
            </p>
            <h2 className="font-display tracking-heading text-4xl sm:text-5xl font-bold text-black dark:text-white">
              Recent Projects
            </h2>
            <p className="mt-3 text-base tracking-body text-black/65 dark:text-white/65">
              A curated selection of recent frontend and full-stack builds.
            </p>
          </div>

          {projects.length > 0 ? (
            <>
              <div className="flex flex-col gap-20">
                {projects.map((project, index) => (
                  <RevealOnScroll key={project._id} delay={index * 80}>
                    <ProjectBanner
                      {...project}
                      index={index}
                      priority={index === 0}
                    />
                  </RevealOnScroll>
                ))}
              </div>
              <div className="mt-14 text-center">
                <Link
                  href="/projects"
                  className="rounded-full inline-flex items-center gap-2 border border-black/15 dark:border-white/20 text-black dark:text-white hover:bg-black/5 dark:hover:bg-white/10 transition-colors duration-200 py-3 px-6 text-sm font-medium focus-dashed"
                >
                  Browse All Projects
                  <LuChevronRight className="w-4 h-4" aria-hidden="true" />
                </Link>
              </div>
            </>
          ) : (
            <p className="text-center text-base tracking-body text-black/65 dark:text-white/65 py-12">
              No projects published yet. Check back soon.
            </p>
          )}
        </div>
      </section>
    </>
  );
}
