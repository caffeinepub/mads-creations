import { Link } from "@tanstack/react-router";
import { motion, useInView } from "motion/react";
import { useRef } from "react";
import PageHero from "../components/PageHero";

const steps = [
  {
    num: "01",
    title: "Discovery & Briefing",
    desc: "We begin with an extended conversation — in your space or ours — to understand how you live, what you love, and what you aspire to. We explore your lifestyle, daily rituals, aesthetic references, and practical requirements before a single line is drawn.",
  },
  {
    num: "02",
    title: "Concept Development",
    desc: "From the brief, we develop a rich concept document: mood boards exploring atmosphere and material direction, a spatial strategy, a proposed material palette, and a design narrative that articulates the intended feeling of the completed space.",
  },
  {
    num: "03",
    title: "Design Presentation",
    desc: "We present detailed 3D visualizations, architectural drawings, and material samples in a curated presentation. This is the moment where the vision becomes tangible — where you can see exactly what your home will become.",
  },
  {
    num: "04",
    title: "Material & Vendor Selection",
    desc: "With design approved, we source the finest materials — visiting stone quarries, fabric mills, and artisan workshops to select every element personally. We curate a network of craftspeople whose standards match ours.",
  },
  {
    num: "05",
    title: "Execution & Project Management",
    desc: "Our project manager assumes full oversight of the site: coordinating contractors, managing timelines, conducting quality inspections, and resolving issues proactively. You receive fortnightly reports and are always just a phone call away.",
  },
  {
    num: "06",
    title: "Handover & Styling",
    desc: "The final phase is the most satisfying: installing furniture, hanging art, positioning accessories, and layering the space into life. We conduct a full walkthrough with you before handing over the keys to your completed home.",
  },
];

function StepItem({ step, index }: { step: (typeof steps)[0]; index: number }) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });
  const isEven = index % 2 === 0;
  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, x: isEven ? -40 : 40 }}
      animate={inView ? { opacity: 1, x: 0 } : {}}
      transition={{ duration: 0.7, ease: [0.25, 0, 0, 1] }}
      className="grid grid-cols-1 lg:grid-cols-2 gap-0 border-b border-[oklch(0.18_0_0)] last:border-b-0"
    >
      <div
        className={`flex items-center justify-center py-20 px-12 ${isEven ? "lg:order-first" : "lg:order-last"} border-b lg:border-b-0 ${isEven ? "lg:border-r" : "lg:border-l"} border-[oklch(0.18_0_0)]`}
      >
        <span
          style={{
            fontFamily: "'Cormorant Garamond', serif",
            color: "var(--gold)",
            opacity: 0.25,
          }}
          className="text-[120px] md:text-[160px] font-light leading-none select-none"
        >
          {step.num}
        </span>
      </div>
      <div
        className={`py-20 px-12 flex flex-col justify-center ${isEven ? "lg:order-last" : "lg:order-first"}`}
      >
        <p className="label-caps mb-6">Step {step.num}</p>
        <h2
          style={{ fontFamily: "'Cormorant Garamond', serif" }}
          className="text-3xl md:text-4xl font-light text-foreground mb-6"
        >
          {step.title}
        </h2>
        <p
          className="text-[oklch(0.60_0.004_80)] leading-relaxed"
          style={{ fontFamily: "'Jost', sans-serif" }}
        >
          {step.desc}
        </p>
      </div>
    </motion.div>
  );
}

export default function Process() {
  return (
    <div>
      <PageHero
        eyebrow="Our Process"
        title="From Vision to Reality"
        subtitle="Six Deliberate Steps"
      />
      <section>
        {steps.map((step, i) => (
          <StepItem key={step.num} step={step} index={i} />
        ))}
      </section>
      <section className="py-32 text-center border-t border-[oklch(0.18_0_0)]">
        <div className="section-container max-w-2xl mx-auto">
          <p className="label-caps mb-8">Ready to Begin</p>
          <h2
            style={{ fontFamily: "'Cormorant Garamond', serif" }}
            className="text-4xl md:text-6xl font-light text-foreground mb-10"
          >
            The First Step is a Conversation
          </h2>
          <Link
            to="/contact"
            className="gold-btn-filled"
            data-ocid="process.primary_button"
          >
            Schedule a Consultation
          </Link>
        </div>
      </section>
    </div>
  );
}
