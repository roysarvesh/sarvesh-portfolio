import { motion } from "framer-motion";
import { ORGANIZATIONS_GRID } from "../../data/portfolioData";

export function OrganizationsAndIntro() {
  return (
    <section
      id="about"
      className="mx-auto max-w-6xl px-5 py-14 sm:px-8 md:py-24"
      aria-labelledby="intro-heading"
    >
      {/* Organizations & Programs Hairline Grid */}
      <div>
        <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.18em] text-[var(--text-muted)]">
          ORGANIZATIONS &amp; PROGRAMS
        </p>

        <div className="mt-5 grid grid-cols-2 overflow-hidden rounded-2xl border border-[var(--border-hairline)] bg-[var(--border-hairline)] gap-px sm:grid-cols-3 lg:grid-cols-6">
          {ORGANIZATIONS_GRID.map((cell) => (
            <div
              key={cell.id}
              className="group flex flex-col items-center justify-center bg-[var(--bg-surface)] px-4 py-6 text-center transition-colors duration-200 hover:bg-[#111217] dark:hover:bg-white"
            >
              <span className="text-sm font-bold tracking-tight text-[var(--text-secondary)] transition-colors group-hover:text-white dark:group-hover:text-[#111217]">
                {cell.name}
              </span>
              <span className="mt-1 font-mono text-[10px] text-[var(--text-muted)] transition-colors group-hover:text-zinc-300 dark:group-hover:text-zinc-600">
                {cell.roleOrContext}
              </span>
            </div>
          ))}
        </div>
      </div>

      {/* Asymmetric Introduction Split */}
      <motion.div
        initial={{ opacity: 0, y: 14 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.15 }}
        transition={{ duration: 0.4 }}
        className="mt-16 grid grid-cols-1 gap-8 md:mt-24 md:grid-cols-12 md:gap-12"
      >
        <div className="md:col-span-7">
          <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.18em] text-[var(--text-muted)]">
            INTRODUCTION
          </p>
          <h2
            id="intro-heading"
            className="mt-4 text-3xl font-light leading-[1.15] tracking-[-0.02em] text-[var(--text-primary)] sm:text-4xl lg:text-[2.75rem]"
          >
            I build intelligent systems that{" "}
            <span className="font-serif italic font-normal">refuse to be ignored.</span>{" "}
            Bridging{" "}
            <span className="font-serif italic font-normal">agentic reasoning</span> with{" "}
            <span className="font-serif italic font-normal">real-world data</span>.
          </h2>
        </div>

        <div className="flex flex-col justify-end gap-4 md:col-span-5">
          <p className="max-w-[65ch] text-base leading-[1.65] text-[var(--text-secondary)]">
            Since October 2026, I&apos;ve been serving as a{" "}
            <strong className="font-semibold text-[var(--text-primary)]">
              Junior AI/ML Engineer at ThirdEye AI (A JBM Group Company)
            </strong>
            , shipping production Agentic AI workflows, RAG services, and OpenCV computer vision
            pipelines.
          </p>
          <p className="max-w-[65ch] text-base leading-[1.65] text-[var(--text-secondary)]">
            Across 33 open repositories, enterprise process mining with Celonis and Alteryx, and
            Google Cloud Diamond League labs, my focus stays simple: clean architecture, verified
            code, and measurable engineering clarity.
          </p>
        </div>
      </motion.div>
    </section>
  );
}
