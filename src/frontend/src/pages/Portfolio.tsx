import { X } from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import { useState } from "react";
import PageHero from "../components/PageHero";

const projects = [
  {
    id: 1,
    title: "The Oberoi Residence",
    category: "Living Room",
    location: "DLF Phase 1, Gurgaon",
    image: "/assets/generated/hero-living-room.dim_1920x1080.jpg",
    desc: "A palatial 8,000 sq ft residence redesigned with a bespoke palette of Nero Marquina marble, handwoven Rajasthani textiles, and custom bronze fixtures. The living spaces flow seamlessly from intimate to grand.",
  },
  {
    id: 2,
    title: "Sharma Private Residence",
    category: "Bedroom",
    location: "Sector 42, Gurgaon",
    image: "/assets/generated/portfolio-bedroom.dim_800x600.jpg",
    desc: "A master suite conceived as a private sanctuary: hand-stitched linen, custom walnut headboard with integrated reading system, and silk drapery that filters morning light into pure warmth.",
  },
  {
    id: 3,
    title: "The Kapoor Estate",
    category: "Kitchen",
    location: "Golf Course Road, Gurgaon",
    image: "/assets/generated/portfolio-kitchen.dim_800x600.jpg",
    desc: "A professional-grade kitchen with matte black lacquer cabinetry, Calacatta marble surfaces, and integrated Gaggenau appliances — designed for a family that cooks with passion and entertains with style.",
  },
  {
    id: 4,
    title: "Mehta Study & Library",
    category: "Study",
    location: "Sushant Lok, Gurgaon",
    image: "/assets/generated/portfolio-study.dim_800x600.jpg",
    desc: "A private library for a bibliophile and art collector: floor-to-ceiling bookshelves in aged walnut, a custom reading table in bronze and leather, and an archive of over 3,000 volumes.",
  },
  {
    id: 5,
    title: "Arora Spa Bathroom",
    category: "Bathroom",
    location: "South City, Gurgaon",
    image: "/assets/generated/portfolio-bathroom.dim_800x600.jpg",
    desc: "A residential spa bathroom with book-matched Onyx walls, a freestanding Agape bathtub, and a rainfall shower enclosure. Lighting is entirely tunable, from bright morning to amber evening.",
  },
  {
    id: 6,
    title: "Sky Penthouse",
    category: "Living Room",
    location: "DLF Crest, Gurgaon",
    image: "/assets/generated/portfolio-penthouse.dim_800x600.jpg",
    desc: "A sky-high penthouse with double-height volumes, panoramic views of the Aravalli hills, and a floating staircase in mild steel and tempered glass. The interiors speak quietly so the view may speak loudly.",
  },
];

const categories = [
  "All",
  "Living Room",
  "Bedroom",
  "Kitchen",
  "Study",
  "Bathroom",
];

export default function Portfolio() {
  const [activeCategory, setActiveCategory] = useState("All");
  const [selectedProject, setSelectedProject] = useState<
    (typeof projects)[0] | null
  >(null);

  const filtered =
    activeCategory === "All"
      ? projects
      : projects.filter((p) => p.category === activeCategory);

  return (
    <div>
      <PageHero
        eyebrow="Our Work"
        title="Selected Projects"
        subtitle="Gurgaon, India"
      />

      <section className="py-12 border-b border-[oklch(0.18_0_0)] sticky top-20 z-30 bg-[oklch(0.08_0_0)]">
        <div className="section-container">
          <div
            className="flex flex-wrap gap-2 justify-center"
            data-ocid="portfolio.tab"
          >
            {categories.map((cat) => (
              <button
                key={cat}
                type="button"
                onClick={() => setActiveCategory(cat)}
                data-ocid="portfolio.tab"
                style={{
                  fontFamily: "'Jost', sans-serif",
                  letterSpacing: "0.2em",
                }}
                className={`px-6 py-2 text-xs font-medium uppercase transition-all duration-400 ${
                  activeCategory === cat
                    ? "border border-[var(--gold)] text-[var(--gold)]"
                    : "border border-[oklch(0.25_0_0)] text-[oklch(0.55_0.005_80)] hover:border-[oklch(0.45_0_0)] hover:text-foreground"
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>
      </section>

      <section className="py-16">
        <div className="section-container">
          <motion.div
            layout
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4"
          >
            <AnimatePresence>
              {filtered.map((project, i) => (
                <motion.div
                  key={project.id}
                  layout
                  initial={{ opacity: 0, scale: 0.96 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.96 }}
                  transition={{ duration: 0.45, delay: i * 0.06 }}
                >
                  <button
                    type="button"
                    onClick={() => setSelectedProject(project)}
                    data-ocid={`portfolio.open_modal_button.${i + 1}`}
                    className="block group relative overflow-hidden w-full text-left"
                    style={{ aspectRatio: "4/5" }}
                  >
                    <img
                      src={project.image}
                      alt={project.title}
                      className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-[1.05]"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/30 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 flex flex-col justify-end p-8">
                      <p className="label-caps text-[var(--gold)] mb-2">
                        {project.category}
                      </p>
                      <p
                        style={{ fontFamily: "'Cormorant Garamond', serif" }}
                        className="text-2xl text-white font-light mb-1"
                      >
                        {project.title}
                      </p>
                      <p
                        className="text-xs text-[oklch(0.70_0.004_80)] tracking-widest uppercase"
                        style={{ fontFamily: "'Jost', sans-serif" }}
                      >
                        {project.location}
                      </p>
                    </div>
                  </button>
                </motion.div>
              ))}
            </AnimatePresence>
          </motion.div>
        </div>
      </section>

      <AnimatePresence>
        {selectedProject && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.35 }}
            className="fixed inset-0 z-50 flex items-center justify-center p-4 md:p-12"
            style={{ backgroundColor: "rgba(4,4,4,0.92)" }}
            onClick={() => setSelectedProject(null)}
          >
            <motion.div
              initial={{ opacity: 0, y: 24, scale: 0.97 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 24, scale: 0.97 }}
              transition={{ duration: 0.4 }}
              className="relative max-w-5xl w-full grid grid-cols-1 lg:grid-cols-2 bg-[oklch(0.09_0_0)] border border-[oklch(0.22_0_0)]"
              onClick={(e) => e.stopPropagation()}
              data-ocid="portfolio.modal"
            >
              <button
                type="button"
                onClick={() => setSelectedProject(null)}
                className="absolute top-4 right-4 z-10 p-2 text-[oklch(0.55_0.005_80)] hover:text-foreground transition-colors"
                data-ocid="portfolio.close_button"
              >
                <X size={20} />
              </button>
              <img
                src={selectedProject.image}
                alt={selectedProject.title}
                className="w-full h-72 lg:h-full object-cover"
              />
              <div className="p-10 flex flex-col justify-center">
                <p className="label-caps mb-6">{selectedProject.category}</p>
                <h2
                  style={{ fontFamily: "'Cormorant Garamond', serif" }}
                  className="text-4xl font-light text-foreground mb-4"
                >
                  {selectedProject.title}
                </h2>
                <p
                  className="text-xs text-[oklch(0.50_0_0)] tracking-[0.2em] uppercase mb-8"
                  style={{ fontFamily: "'Jost', sans-serif" }}
                >
                  {selectedProject.location}
                </p>
                <p
                  className="text-sm text-[oklch(0.60_0.004_80)] leading-relaxed"
                  style={{ fontFamily: "'Jost', sans-serif" }}
                >
                  {selectedProject.desc}
                </p>
                <div className="section-divider" />
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
