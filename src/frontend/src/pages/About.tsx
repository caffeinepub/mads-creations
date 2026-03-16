import { Link } from "@tanstack/react-router";
import { motion, useInView } from "motion/react";
import { useRef } from "react";
import PageHero from "../components/PageHero";

function FadeInUp({
  children,
  delay = 0,
}: { children: React.ReactNode; delay?: number }) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });
  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 32 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.7, delay, ease: [0.25, 0, 0, 1] }}
    >
      {children}
    </motion.div>
  );
}

const values = [
  {
    id: "v1",
    title: "Premium Craftsmanship",
    desc: "We partner with India's finest artisans and craftspeople, insisting on quality that outlasts trends.",
    num: "01",
  },
  {
    id: "v2",
    title: "Organized Process",
    desc: "A meticulous project framework ensures every phase is planned, communicated, and executed flawlessly.",
    num: "02",
  },
  {
    id: "v3",
    title: "Transparent Communication",
    desc: "No surprises. Our clients receive regular updates, detailed documentation, and open dialogue at every stage.",
    num: "03",
  },
  {
    id: "v4",
    title: "Timely Delivery",
    desc: "We respect your time as much as we respect your vision. Our record of on-time delivery is our pride.",
    num: "04",
  },
];

export default function About() {
  return (
    <div>
      <PageHero
        eyebrow="About MADS Creations"
        title="A Legacy of Refined Interiors"
        subtitle="Gurgaon's Premier Design Studio"
      />

      <section className="py-28 border-b border-[oklch(0.18_0_0)]">
        <div className="section-container">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <FadeInUp>
              <p className="label-caps mb-8">Our Story</p>
              <h2
                style={{ fontFamily: "'Cormorant Garamond', serif" }}
                className="text-4xl md:text-5xl font-light text-foreground mb-8"
              >
                Where Architecture Meets Artistry
              </h2>
              <div
                className="space-y-5 text-[oklch(0.60_0.004_80)] leading-relaxed"
                style={{ fontFamily: "'Jost', sans-serif" }}
              >
                <p>
                  MADS Creations was born out of a deep conviction that the
                  spaces we inhabit shape how we think, feel, and live. Founded
                  by a team of architects and interior designers with
                  international training and a love for Indian craft traditions,
                  the studio quickly established itself as Gurgaon’s most
                  sought-after luxury interior practice.
                </p>
                <p>
                  Each project is approached as a unique commission — never
                  templated, never rushed. We begin by listening: to the
                  client’s aspirations, to the light that falls through a
                  particular window, to the grain of materials that will be
                  touched every day.
                </p>
                <p>
                  Operating from our studio in Gurgaon, we serve clients across
                  the National Capital Region, bringing the same exacting
                  standards to a 2,500 sq ft urban apartment as to a 15,000 sq
                  ft villa.
                </p>
              </div>
              <div className="section-divider" />
            </FadeInUp>
            <FadeInUp delay={0.15}>
              <div className="relative">
                <img
                  src="/assets/generated/portfolio-foyer.dim_800x600.jpg"
                  alt="MADS Creations studio work"
                  className="w-full h-[500px] object-cover"
                />
                <div
                  className="absolute -bottom-4 -right-4 w-32 h-32 border border-[var(--gold)]"
                  style={{ background: "oklch(0.11 0 0)" }}
                />
              </div>
            </FadeInUp>
          </div>
        </div>
      </section>

      <section className="py-28 border-b border-[oklch(0.18_0_0)]">
        <div className="section-container">
          <FadeInUp>
            <div className="text-center mb-16">
              <p className="label-caps mb-4">Our Principles</p>
              <h2
                style={{ fontFamily: "'Cormorant Garamond', serif" }}
                className="text-4xl md:text-6xl font-light"
              >
                What We Stand For
              </h2>
            </div>
          </FadeInUp>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-0 border border-[oklch(0.22_0_0)]">
            {values.map((v, i) => (
              <FadeInUp key={v.id} delay={i * 0.1}>
                <div
                  className="p-10 border-r last:border-r-0 border-[oklch(0.22_0_0)]"
                  style={{ borderTop: "2px solid var(--gold)" }}
                >
                  <p
                    className="text-[var(--gold)] text-xs mb-6"
                    style={{
                      fontFamily: "'Jost', sans-serif",
                      letterSpacing: "0.25em",
                    }}
                  >
                    {v.num}
                  </p>
                  <h3
                    style={{ fontFamily: "'Cormorant Garamond', serif" }}
                    className="text-xl font-light text-foreground mb-4"
                  >
                    {v.title}
                  </h3>
                  <p
                    className="text-sm text-[oklch(0.55_0.005_80)] leading-relaxed"
                    style={{ fontFamily: "'Jost', sans-serif" }}
                  >
                    {v.desc}
                  </p>
                </div>
              </FadeInUp>
            ))}
          </div>
        </div>
      </section>

      <section className="py-28">
        <div className="section-container text-center max-w-3xl mx-auto">
          <FadeInUp>
            <p className="label-caps mb-8">The Team</p>
            <h2
              style={{ fontFamily: "'Cormorant Garamond', serif" }}
              className="text-4xl md:text-5xl font-light mb-8"
            >
              Designers, Architects & Dreamers
            </h2>
            <p
              className="text-[oklch(0.60_0.004_80)] leading-relaxed mb-6"
              style={{ fontFamily: "'Jost', sans-serif" }}
            >
              Our core team of eight combines formal training in architecture
              and interior design with years of on-site experience. We
              deliberately remain small — because great design demands undivided
              attention. Every project is led by a senior designer who remains
              your single point of contact from first consultation to final
              handover.
            </p>
            <p
              className="text-[oklch(0.50_0.004_80)] leading-relaxed"
              style={{ fontFamily: "'Jost', sans-serif" }}
            >
              We augment our team with a curated network of specialist
              consultants — lighting designers, landscape architects, art
              advisors — to bring a truly holistic sensibility to every
              commission.
            </p>
            <div className="section-divider mx-auto" />
            <Link
              to="/contact"
              className="gold-btn"
              data-ocid="about.primary_button"
            >
              Work With Us
            </Link>
          </FadeInUp>
        </div>
      </section>
    </div>
  );
}
