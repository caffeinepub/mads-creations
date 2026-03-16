import { Link } from "@tanstack/react-router";
import { motion, useInView } from "motion/react";
import { useRef } from "react";

function FadeInUp({
  children,
  delay = 0,
}: { children: React.ReactNode; delay?: number }) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });
  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 36 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.8, delay, ease: [0.22, 1, 0.36, 1] }}
    >
      {children}
    </motion.div>
  );
}

const portfolioTeaserItems = [
  {
    id: "living",
    image: "/assets/generated/hero-living-room.dim_1920x1080.jpg",
    title: "The Oberoi Residence",
    category: "Living Room",
    location: "DLF Phase 1",
  },
  {
    id: "bedroom",
    image: "/assets/generated/portfolio-bedroom.dim_800x600.jpg",
    title: "Sharma Private Residence",
    category: "Bedroom",
    location: "Sector 42",
  },
  {
    id: "kitchen",
    image: "/assets/generated/portfolio-kitchen.dim_800x600.jpg",
    title: "The Kapoor Estate",
    category: "Kitchen",
    location: "Golf Course Road",
  },
];

const homeServices = [
  {
    id: "s1",
    number: "01",
    title: "Luxury Residential Interiors",
    desc: "Complete interior architecture and design for private residences — from spatial planning to the final styling layer.",
  },
  {
    id: "s2",
    number: "02",
    title: "Custom Furniture & Joinery",
    desc: "Bespoke furniture designed and fabricated to exact specifications — every piece a collaboration between artisan and architect.",
  },
  {
    id: "s3",
    number: "03",
    title: "Project Management",
    desc: "End-to-end coordination, vendor management, and on-site supervision ensuring zero compromise on quality or timeline.",
  },
];

export default function Home() {
  return (
    <div>
      {/* ─── Hero ─── */}
      <section
        data-ocid="hero.section"
        className="relative min-h-screen flex items-center justify-center overflow-hidden"
      >
        <div
          className="absolute inset-0 bg-cover bg-center"
          style={{
            backgroundImage:
              "url('/assets/generated/hero-living-room.dim_1920x1080.jpg')",
          }}
        />
        {/* Gradient overlay — heavier at bottom for text legibility */}
        <div
          className="absolute inset-0"
          style={{
            background:
              "linear-gradient(to bottom, rgba(6,6,6,0.45) 0%, rgba(6,6,6,0.68) 60%, rgba(6,6,6,0.82) 100%)",
          }}
        />

        <div className="relative z-10 text-center px-6 max-w-5xl mx-auto">
          <motion.p
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7 }}
            className="label-caps mb-12"
          >
            Luxury Interior Design · Gurgaon, India
          </motion.p>

          {/* Fix P1: Dramatically larger hero headline with tight editorial leading */}
          <motion.h1
            initial={{ opacity: 0, y: 32 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{
              duration: 1.0,
              delay: 0.15,
              ease: [0.22, 1, 0.36, 1],
            }}
            style={{
              fontFamily: "'Cormorant Garamond', serif",
              letterSpacing: "0.03em",
              lineHeight: "0.88",
            }}
            className="text-[clamp(4rem,13vw,130px)] font-light text-white"
          >
            Crafting Spaces
            <br />
            <em
              style={{
                paddingLeft: "clamp(1.5rem, 5vw, 5rem)",
                display: "block",
              }}
            >
              of Distinction
            </em>
          </motion.h1>

          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.65 }}
            className="mt-14 flex flex-col sm:flex-row gap-4 justify-center"
          >
            <Link
              to="/portfolio"
              className="gold-btn"
              data-ocid="hero.primary_button"
            >
              Explore Our Work
            </Link>
            <Link
              to="/contact"
              className="gold-btn-filled"
              data-ocid="hero.secondary_button"
            >
              Book Consultation
            </Link>
          </motion.div>
        </div>

        <div className="absolute bottom-10 left-1/2 -translate-x-1/2">
          <motion.div
            animate={{ y: [0, 10, 0] }}
            transition={{
              repeat: Number.POSITIVE_INFINITY,
              duration: 2.4,
              ease: "easeInOut",
            }}
            className="w-px h-14"
            style={{ backgroundColor: "var(--gold-dim)" }}
          />
        </div>
      </section>

      {/* ─── Philosophy ─── */}
      <section className="py-32 md:py-40 border-b border-[oklch(0.18_0_0)]">
        <div className="section-container">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-28 items-start">
            <FadeInUp>
              {/* Fix P1: Larger italic quote — the typographic statement of this section */}
              <p
                style={{
                  fontFamily: "'Cormorant Garamond', serif",
                  lineHeight: "1.15",
                }}
                className="text-[clamp(2rem,4.5vw,3.5rem)] font-light italic text-foreground"
              >
                &ldquo;Great design is not the absence of ornamentation — it is
                the presence of intention in every surface, every proportion,
                every silence.&rdquo;
              </p>
            </FadeInUp>
            <FadeInUp delay={0.18}>
              <div className="flex items-center gap-4 mb-8">
                <span
                  className="w-px h-8 flex-shrink-0"
                  style={{ backgroundColor: "var(--gold)" }}
                />
                <p className="label-caps">Our Philosophy</p>
              </div>
              <p
                className="text-[oklch(0.62_0.004_80)] leading-[1.85] mb-6 text-base"
                style={{ fontFamily: "'Jost', sans-serif" }}
              >
                MADS Creations was founded on the belief that a home is not
                merely a structure — it is an autobiography. Every project we
                undertake is a careful translation of a client's aspirations
                into spatial language: the language of material, light,
                proportion, and craft.
              </p>
              <p
                className="text-[oklch(0.52_0.005_80)] leading-[1.85] text-base"
                style={{ fontFamily: "'Jost', sans-serif" }}
              >
                Based in Gurgaon, we work with discerning clients across the
                National Capital Region, bringing international sensibility with
                deeply personal attention to every commission.
              </p>
            </FadeInUp>
          </div>
        </div>
      </section>

      {/* ─── Services Teaser ─── */}
      <section className="py-32 md:py-40 border-b border-[oklch(0.18_0_0)]">
        <div className="section-container">
          <FadeInUp>
            <div className="mb-16 md:mb-20">
              <div className="flex items-center gap-4 mb-8">
                <span
                  className="w-px h-8 flex-shrink-0"
                  style={{ backgroundColor: "var(--gold)" }}
                />
                <p className="label-caps">What We Do</p>
              </div>
              {/* Fix P1: Section h2 at genuine luxury scale */}
              <h2
                style={{
                  fontFamily: "'Cormorant Garamond', serif",
                  lineHeight: "0.9",
                }}
                className="text-[clamp(3rem,8vw,8rem)] font-light text-foreground"
              >
                Our
                <br />
                <em>Disciplines</em>
              </h2>
            </div>
          </FadeInUp>

          {/* Fix P2: Services as a borderless list with watermark numbers, not a box grid */}
          <div className="border-t border-[oklch(0.18_0_0)]">
            {homeServices.map((svc, i) => (
              <FadeInUp key={svc.id} delay={i * 0.1}>
                <div className="group relative grid grid-cols-1 md:grid-cols-[1fr_2fr] gap-8 md:gap-16 py-14 md:py-16 border-b border-[oklch(0.18_0_0)] overflow-hidden">
                  {/* Giant watermark number — editorial signature */}
                  <span
                    aria-hidden
                    style={{
                      fontFamily: "'Cormorant Garamond', serif",
                      color: "var(--gold)",
                      opacity: 0.07,
                      fontSize: "clamp(8rem, 18vw, 16rem)",
                      lineHeight: 1,
                      position: "absolute",
                      right: "-0.02em",
                      top: "50%",
                      transform: "translateY(-50%)",
                      userSelect: "none",
                      pointerEvents: "none",
                    }}
                  >
                    {svc.number}
                  </span>
                  <div className="flex items-start pt-1">
                    <p
                      className="label-caps"
                      style={{ letterSpacing: "0.25em" }}
                    >
                      {svc.number}
                    </p>
                  </div>
                  <div>
                    <h3
                      style={{
                        fontFamily: "'Cormorant Garamond', serif",
                        lineHeight: "1.05",
                      }}
                      className="text-[clamp(1.75rem,3.5vw,2.75rem)] font-light text-foreground mb-5"
                    >
                      {svc.title}
                    </h3>
                    <p
                      className="text-[oklch(0.55_0.005_80)] leading-[1.85] text-base max-w-prose"
                      style={{ fontFamily: "'Jost', sans-serif" }}
                    >
                      {svc.desc}
                    </p>
                  </div>
                </div>
              </FadeInUp>
            ))}
          </div>

          <div className="mt-14">
            <Link
              to="/services"
              className="gold-btn"
              data-ocid="home.primary_button"
            >
              View All Services
            </Link>
          </div>
        </div>
      </section>

      {/* ─── Portfolio Teaser ─── */}
      <section className="py-32 md:py-40 border-b border-[oklch(0.18_0_0)]">
        <div className="section-container">
          <FadeInUp>
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-8 mb-12 md:mb-16">
              <div>
                <div className="flex items-center gap-4 mb-8">
                  <span
                    className="w-px h-8 flex-shrink-0"
                    style={{ backgroundColor: "var(--gold)" }}
                  />
                  <p className="label-caps">Selected Works</p>
                </div>
                <h2
                  style={{
                    fontFamily: "'Cormorant Garamond', serif",
                    lineHeight: "0.9",
                  }}
                  className="text-[clamp(3rem,8vw,8rem)] font-light text-foreground"
                >
                  Recent
                  <br />
                  <em>Projects</em>
                </h2>
              </div>
              <Link
                to="/portfolio"
                className="self-start md:self-auto gold-btn"
                data-ocid="home.secondary_button"
              >
                View All Work
              </Link>
            </div>
          </FadeInUp>

          {/* Fix P2: Asymmetric editorial grid — hero + stacked pair */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
            {/* Hero image — spans 2 columns */}
            <FadeInUp>
              <Link
                to="/portfolio"
                className="block group relative overflow-hidden md:col-span-2"
                style={{ aspectRatio: "16/11" }}
              >
                <img
                  src={portfolioTeaserItems[0].image}
                  alt={portfolioTeaserItems[0].title}
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/15 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 flex flex-col justify-end p-8 md:p-10">
                  <p className="label-caps text-[var(--gold)] mb-2">
                    {portfolioTeaserItems[0].category}
                  </p>
                  <p
                    style={{
                      fontFamily: "'Cormorant Garamond', serif",
                      lineHeight: "1.1",
                    }}
                    className="text-2xl md:text-3xl text-white font-light"
                  >
                    {portfolioTeaserItems[0].title}
                  </p>
                  <p
                    className="text-[10px] text-[oklch(0.65_0.004_80)] mt-2 tracking-widest uppercase"
                    style={{ fontFamily: "'Jost', sans-serif" }}
                  >
                    {portfolioTeaserItems[0].location}
                  </p>
                </div>
              </Link>
            </FadeInUp>

            {/* Stacked pair — right column */}
            <div className="flex flex-col gap-3">
              {portfolioTeaserItems.slice(1).map((item, i) => (
                <FadeInUp key={item.id} delay={(i + 1) * 0.1}>
                  <Link
                    to="/portfolio"
                    className="block group relative overflow-hidden flex-1"
                    style={{ aspectRatio: "4/3" }}
                  >
                    <img
                      src={item.image}
                      alt={item.title}
                      className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 flex flex-col justify-end p-6">
                      <p
                        className="label-caps text-[var(--gold)] mb-1"
                        style={{ fontSize: "9px" }}
                      >
                        {item.category}
                      </p>
                      <p
                        style={{
                          fontFamily: "'Cormorant Garamond', serif",
                          lineHeight: "1.1",
                        }}
                        className="text-lg text-white font-light"
                      >
                        {item.title}
                      </p>
                    </div>
                  </Link>
                </FadeInUp>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ─── Testimonial Teaser ─── */}
      <section className="py-32 md:py-40 border-b border-[oklch(0.18_0_0)]">
        <div className="section-container">
          <FadeInUp>
            <div className="max-w-4xl">
              <div className="flex items-center gap-4 mb-12">
                <span
                  className="w-px h-8 flex-shrink-0"
                  style={{ backgroundColor: "var(--gold)" }}
                />
                <p className="label-caps">Client Stories</p>
              </div>
              {/* Fix P1: Quote at proper editorial scale */}
              <div
                style={{
                  fontFamily: "'Cormorant Garamond', serif",
                  fontSize: "clamp(5rem, 14vw, 11rem)",
                  lineHeight: 0.6,
                  color: "var(--gold)",
                  opacity: 0.6,
                  marginBottom: "-0.5rem",
                }}
                aria-hidden
              >
                &ldquo;
              </div>
              <blockquote
                style={{
                  fontFamily: "'Cormorant Garamond', serif",
                  lineHeight: "1.2",
                }}
                className="text-[clamp(1.6rem,3.5vw,3rem)] font-light text-foreground italic mb-10"
              >
                Working with MADS Creations was transformative. They didn’t
                design a home — they designed a life we hadn’t yet imagined.
              </blockquote>
              <div className="flex items-center gap-6">
                <span
                  className="w-8 h-px"
                  style={{ backgroundColor: "var(--gold)" }}
                />
                <div>
                  <p
                    className="text-sm text-foreground"
                    style={{
                      fontFamily: "'Jost', sans-serif",
                      letterSpacing: "0.12em",
                    }}
                  >
                    Vikram & Priya Oberoi
                  </p>
                  <p
                    className="text-[10px] text-[oklch(0.45_0_0)] mt-1 tracking-[0.2em] uppercase"
                    style={{ fontFamily: "'Jost', sans-serif" }}
                  >
                    DLF Phase 1, Gurgaon
                  </p>
                </div>
              </div>
              <div className="mt-12">
                <Link
                  to="/testimonials"
                  className="gold-btn"
                  data-ocid="home.secondary_button"
                >
                  Read All Testimonials
                </Link>
              </div>
            </div>
          </FadeInUp>
        </div>
      </section>

      {/* ─── CTA Banner ─── */}
      <section
        className="py-36 md:py-48"
        style={{ backgroundColor: "oklch(0.07 0 0)" }}
      >
        <div className="section-container">
          <FadeInUp>
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-end">
              <div>
                <div className="flex items-center gap-4 mb-8">
                  <span
                    className="w-px h-8 flex-shrink-0"
                    style={{ backgroundColor: "var(--gold)" }}
                  />
                  <p className="label-caps">Begin Your Journey</p>
                </div>
                {/* Fix P1: Heading that fills the column — removed the redundant repetition */}
                <h2
                  style={{
                    fontFamily: "'Cormorant Garamond', serif",
                    lineHeight: "0.9",
                  }}
                  className="text-[clamp(3rem,8vw,8rem)] font-light text-foreground"
                >
                  Every great space begins
                  <br />
                  <em>with a conversation.</em>
                </h2>
              </div>
              <div className="lg:pb-3">
                <p
                  className="text-base text-[oklch(0.55_0.005_80)] leading-[1.85] mb-10 max-w-md"
                  style={{ fontFamily: "'Jost', sans-serif" }}
                >
                  Tell us about your vision. We’ll listen first, design second,
                  and deliver something that exceeds what you imagined.
                </p>
                <Link
                  to="/contact"
                  className="gold-btn-filled"
                  data-ocid="home.primary_button"
                >
                  Schedule a Consultation
                </Link>
              </div>
            </div>
          </FadeInUp>
        </div>
      </section>
    </div>
  );
}
