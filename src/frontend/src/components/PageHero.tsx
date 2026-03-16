import { motion } from "motion/react";

interface PageHeroProps {
  eyebrow?: string;
  title: string;
  subtitle?: string;
}

export default function PageHero({ eyebrow, title, subtitle }: PageHeroProps) {
  return (
    // Fix P0: Left-aligned, dramatically scaled, editorial composition
    <section className="page-hero">
      {/* Ghost watermark number — decorative depth layer */}
      <div
        aria-hidden
        className="absolute right-0 top-0 bottom-0 flex items-center pointer-events-none select-none overflow-hidden pr-4 md:pr-8"
      >
        <span
          style={{
            fontFamily: "'Cormorant Garamond', serif",
            fontSize: "clamp(16rem, 28vw, 38rem)",
            lineHeight: 1,
            color: "oklch(0.96 0.005 80)",
            opacity: 0.028,
            letterSpacing: "-0.04em",
            userSelect: "none",
          }}
        >
          M
        </span>
      </div>

      <div className="section-container relative z-10">
        {eyebrow && (
          <motion.div
            initial={{ opacity: 0, x: -12 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
            className="flex items-center gap-4 mb-8 md:mb-10"
          >
            {/* Vertical gold accent — replaces the template underline */}
            <span
              className="flex-shrink-0 w-px h-8"
              style={{ backgroundColor: "var(--gold)" }}
            />
            <p className="label-caps">{eyebrow}</p>
          </motion.div>
        )}

        <motion.h1
          initial={{ opacity: 0, y: 28 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
          style={{ fontFamily: "'Cormorant Garamond', serif" }}
          className="
            font-light text-foreground
            text-[clamp(3.5rem,9vw,9rem)]
            leading-[0.9]
            tracking-[0.01em]
            max-w-[14ch]
          "
        >
          {title}
        </motion.h1>

        {subtitle && (
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.6, delay: 0.35 }}
            className="mt-8 text-[10px] text-[oklch(0.50_0.005_80)] tracking-[0.3em] uppercase"
            style={{ fontFamily: "'Jost', sans-serif" }}
          >
            {subtitle}
          </motion.p>
        )}
      </div>
    </section>
  );
}
