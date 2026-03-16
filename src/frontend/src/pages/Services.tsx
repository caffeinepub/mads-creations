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

const services = [
  {
    id: "residential",
    number: "01",
    title: "Luxury Residential Interiors",
    image: "/assets/generated/hero-living-room.dim_1920x1080.jpg",
    items: [
      "Complete spatial planning and interior architecture",
      "Custom millwork, ceilings, and built-in furniture design",
      "Material selection: stone, wood, metal, and textiles",
      "Lighting design — ambient, task, and decorative layers",
      "Art and accessory curation",
      "3D visualizations and technical drawings",
    ],
    desc: "Our flagship service is the design of complete luxury residences — from raw space to fully inhabited home. We treat each project as an architectural commission, ensuring spatial coherence, material integrity, and an environment that will endure beautifully for decades.",
  },
  {
    id: "furniture",
    number: "02",
    title: "Custom Furniture & Joinery",
    image: "/assets/generated/portfolio-study.dim_800x600.jpg",
    items: [
      "Bespoke furniture design and specification",
      "Collaboration with master craftsmen and ateliers",
      "Kitchen cabinetry and wardrobe design",
      "Upholstery and textile specification",
      "Antique sourcing and restoration",
      "Import procurement from Europe and Japan",
    ],
    desc: "Off-the-shelf furniture cannot accommodate the specificity of a truly designed interior. We design every piece of built-in and freestanding furniture from first principles, working with India’s finest craftspeople and international ateliers to realise them.",
  },
  {
    id: "management",
    number: "03",
    title: "Project Management & Execution",
    image: "/assets/generated/portfolio-kitchen.dim_800x600.jpg",
    items: [
      "Contractor selection and management",
      "Site supervision and quality control",
      "Material and vendor coordination",
      "Phased timeline management",
      "Snag list and handover protocol",
      "Post-handover support",
    ],
    desc: "Exceptional design is only as good as its execution. Our project management service ensures the highest standards of quality throughout construction and fit-out — with fortnightly site reports, transparent cost tracking, and the assurance of a dedicated project manager.",
  },
];

export default function Services() {
  return (
    <div>
      <PageHero
        eyebrow="Our Services"
        title="What We Offer"
        subtitle="Bespoke Design, End to End"
      />

      {services.map((svc, i) => (
        <section
          key={svc.id}
          className="py-28 border-b border-[oklch(0.18_0_0)]"
        >
          <div className="section-container">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
              <FadeInUp delay={i % 2 === 1 ? 0.1 : 0}>
                <div className={i % 2 === 1 ? "lg:order-2" : ""}>
                  <p
                    className="text-[var(--gold)] text-xs mb-6"
                    style={{
                      fontFamily: "'Jost', sans-serif",
                      letterSpacing: "0.3em",
                    }}
                  >
                    {svc.number}
                  </p>
                  <h2
                    style={{ fontFamily: "'Cormorant Garamond', serif" }}
                    className="text-4xl md:text-5xl font-light text-foreground mb-8"
                  >
                    {svc.title}
                  </h2>
                  <p
                    className="text-[oklch(0.60_0.004_80)] leading-relaxed mb-10"
                    style={{ fontFamily: "'Jost', sans-serif" }}
                  >
                    {svc.desc}
                  </p>
                  <ul className="space-y-3">
                    {svc.items.map((item) => (
                      <li
                        key={item}
                        className="flex items-center gap-4 text-sm text-[oklch(0.65_0.004_80)]"
                        style={{ fontFamily: "'Jost', sans-serif" }}
                      >
                        <span
                          className="w-4 h-px flex-shrink-0"
                          style={{ backgroundColor: "var(--gold)" }}
                        />
                        {item}
                      </li>
                    ))}
                  </ul>
                </div>
              </FadeInUp>
              <FadeInUp delay={i % 2 === 1 ? 0 : 0.1}>
                <div className={i % 2 === 1 ? "lg:order-1" : ""}>
                  <img
                    src={svc.image}
                    alt={svc.title}
                    className="w-full h-[500px] object-cover"
                  />
                </div>
              </FadeInUp>
            </div>
          </div>
        </section>
      ))}

      <section className="py-20 border-b border-[oklch(0.18_0_0)]">
        <div className="section-container text-center">
          <FadeInUp>
            <p className="label-caps mb-4">Investment</p>
            <h2
              style={{ fontFamily: "'Cormorant Garamond', serif" }}
              className="text-3xl md:text-4xl font-light text-foreground mb-4"
            >
              Bespoke projects from{" "}
              <span style={{ color: "var(--gold)" }}>₹15 Lakhs</span>
            </h2>
            <p
              className="text-sm text-[oklch(0.55_0.005_80)] max-w-lg mx-auto mb-10"
              style={{ fontFamily: "'Jost', sans-serif" }}
            >
              Every project is uniquely scoped. We offer complimentary 30-minute
              consultations to understand your vision before proposing a fee
              structure.
            </p>
            <Link
              to="/contact"
              className="gold-btn-filled"
              data-ocid="services.primary_button"
            >
              Request a Consultation
            </Link>
          </FadeInUp>
        </div>
      </section>
    </div>
  );
}
