import { Skeleton } from "@/components/ui/skeleton";
import { Link } from "@tanstack/react-router";
import { motion, useInView } from "motion/react";
import { useRef } from "react";
import PageHero from "../components/PageHero";
import { useTestimonials } from "../hooks/useQueries";

const fallbackTestimonials = [
  {
    id: 1n,
    clientName: "Vikram & Priya Oberoi",
    quote:
      "Working with MADS Creations was transformative. They didn’t design a home — they designed a life we hadn’t yet imagined. Every detail exceeds what we dared to hope for.",
    rating: 5n,
    location: "DLF Phase 1, Gurgaon",
    project: "Complete Home Design, 8,000 sq ft",
  },
  {
    id: 2n,
    clientName: "Rajesh Sharma",
    quote:
      "What sets MADS apart is not just their taste — which is impeccable — but their process. We knew at every moment where our project stood. Not a single surprise on the invoice.",
    rating: 5n,
    location: "Sector 42, Gurgaon",
    project: "Master Bedroom & Dressing Suite",
  },
  {
    id: 3n,
    clientName: "Anita Kapoor",
    quote:
      "I came with a Pinterest board and an impossible brief. The team distilled everything into something more coherent and more beautiful than I could have imagined. Pure magic.",
    rating: 5n,
    location: "Golf Course Road, Gurgaon",
    project: "Kitchen & Dining Renovation",
  },
  {
    id: 4n,
    clientName: "Dr. Suresh Mehta",
    quote:
      "My study is now the room where I do my best thinking. The library wall, the reading chair, the light — all conspire together. MADS understood what I needed better than I did.",
    rating: 5n,
    location: "Sushant Lok, Gurgaon",
    project: "Study & Private Library",
  },
  {
    id: 5n,
    clientName: "Neha & Kartik Arora",
    quote:
      "The bathroom they designed for us feels like a five-star retreat. We’ve had friends offer to move in. On time, on budget, and beyond expectation — what more could you ask?",
    rating: 5n,
    location: "South City, Gurgaon",
    project: "Master Bathroom & Spa",
  },
  {
    id: 6n,
    clientName: "Aditya Singhania",
    quote:
      "The penthouse was a raw shell. MADS turned it into an architecture magazine cover. The process was collaborative, transparent, and frankly enjoyable.",
    rating: 5n,
    location: "DLF Crest, Gurgaon",
    project: "Sky Penthouse, 5,200 sq ft",
  },
];

function StarRating({ count }: { count: number }) {
  return (
    <div className="flex gap-1">
      {[1, 2, 3, 4, 5].map((n) => (
        <span
          key={n}
          style={{ color: n <= count ? "var(--gold)" : "oklch(0.30 0 0)" }}
        >
          ★
        </span>
      ))}
    </div>
  );
}

function FadeInUp({
  children,
  delay = 0,
}: { children: React.ReactNode; delay?: number }) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-60px" });
  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 28 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.6, delay, ease: [0.25, 0, 0, 1] }}
    >
      {children}
    </motion.div>
  );
}

export default function Testimonials() {
  const { data, isLoading, isError } = useTestimonials();
  const testimonials = data && data.length > 0 ? data : fallbackTestimonials;

  return (
    <div>
      <PageHero
        eyebrow="Client Stories"
        title="What Our Clients Say"
        subtitle="Voices from Our Portfolio"
      />
      <section className="py-24">
        <div className="section-container">
          {isLoading && (
            <div
              data-ocid="testimonials.loading_state"
              className="grid grid-cols-1 md:grid-cols-2 gap-6"
            >
              {[1, 2, 3, 4].map((n) => (
                <Skeleton
                  key={n}
                  className="h-64 w-full bg-[oklch(0.14_0_0)]"
                />
              ))}
            </div>
          )}
          {isError && (
            <div
              data-ocid="testimonials.error_state"
              className="text-center py-16 border border-[oklch(0.22_0_0)]"
            >
              <p
                className="text-[oklch(0.55_0.005_80)]"
                style={{ fontFamily: "'Jost', sans-serif" }}
              >
                Unable to load testimonials at this time.
              </p>
            </div>
          )}
          {!isLoading && (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {testimonials.map((t, i) => (
                <FadeInUp key={String(t.id)} delay={i * 0.08}>
                  <article
                    data-ocid={`testimonials.item.${i + 1}`}
                    className="p-10 border border-[oklch(0.22_0_0)] h-full flex flex-col"
                    style={{ borderTop: "1px solid var(--gold)" }}
                  >
                    <div className="mb-6">
                      <StarRating count={Number(t.rating)} />
                    </div>
                    <div
                      className="text-4xl leading-none mb-4"
                      style={{
                        color: "var(--gold)",
                        fontFamily: "'Cormorant Garamond', serif",
                        lineHeight: 0.7,
                      }}
                    >
                      &ldquo;
                    </div>
                    <blockquote
                      style={{ fontFamily: "'Cormorant Garamond', serif" }}
                      className="text-xl md:text-2xl font-light text-foreground italic leading-relaxed flex-1 mb-8"
                    >
                      {t.quote}
                    </blockquote>
                    <div>
                      <p
                        className="text-sm font-medium text-foreground"
                        style={{
                          fontFamily: "'Jost', sans-serif",
                          letterSpacing: "0.1em",
                        }}
                      >
                        {t.clientName}
                      </p>
                      <p
                        className="text-xs text-[var(--gold)] mt-1"
                        style={{
                          fontFamily: "'Jost', sans-serif",
                          letterSpacing: "0.15em",
                        }}
                      >
                        {t.project}
                      </p>
                      <p
                        className="text-xs text-[oklch(0.45_0_0)] mt-1"
                        style={{
                          fontFamily: "'Jost', sans-serif",
                          letterSpacing: "0.1em",
                        }}
                      >
                        {t.location}
                      </p>
                    </div>
                  </article>
                </FadeInUp>
              ))}
            </div>
          )}
          <div className="text-center mt-20">
            <FadeInUp>
              <Link
                to="/contact"
                className="gold-btn"
                data-ocid="testimonials.primary_button"
              >
                Begin Your Own Story
              </Link>
            </FadeInUp>
          </div>
        </div>
      </section>
    </div>
  );
}
