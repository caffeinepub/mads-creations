import { Link, useRouterState } from "@tanstack/react-router";
import { Menu, X } from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import { useEffect, useState } from "react";

const navLinks = [
  { label: "Home", to: "/" },
  { label: "About", to: "/about" },
  { label: "Services", to: "/services" },
  { label: "Portfolio", to: "/portfolio" },
  { label: "Process", to: "/process" },
  { label: "Testimonials", to: "/testimonials" },
  { label: "Contact", to: "/contact" },
] as const;

export default function Nav() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const routerState = useRouterState();
  const pathname = routerState.location.pathname;
  const isHome = pathname === "/";

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 60);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // biome-ignore lint/correctness/useExhaustiveDependencies: close menu on navigation
  useEffect(() => {
    setMenuOpen(false);
  }, [pathname]);

  const navBg =
    scrolled || !isHome
      ? "bg-[oklch(0.08_0_0)]/95 backdrop-blur-sm border-b border-[oklch(0.22_0_0)]"
      : "bg-transparent";

  return (
    <>
      <nav
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${navBg}`}
      >
        <div className="section-container flex items-center justify-between h-20">
          <Link
            to="/"
            className="flex flex-col leading-none"
            data-ocid="nav.link"
          >
            <span
              style={{
                fontFamily: "'Cormorant Garamond', serif",
                letterSpacing: "0.3em",
              }}
              className="text-2xl font-light text-foreground"
            >
              MADS
            </span>
            <span
              style={{
                fontFamily: "'Jost', sans-serif",
                letterSpacing: "0.4em",
              }}
              className="text-[9px] font-medium uppercase text-[var(--gold)] mt-0.5"
            >
              CREATIONS
            </span>
          </Link>

          <div className="hidden lg:flex items-center gap-8">
            {navLinks.map((link) => (
              <Link
                key={link.to}
                to={link.to}
                data-ocid="nav.link"
                className={`nav-link ${pathname === link.to ? "text-[var(--gold)]" : "text-[oklch(0.65_0.004_80)] hover:text-foreground"}`}
              >
                {link.label}
              </Link>
            ))}
          </div>

          <button
            type="button"
            className="lg:hidden text-foreground p-2"
            onClick={() => setMenuOpen(!menuOpen)}
            aria-label="Toggle menu"
          >
            {menuOpen ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>
      </nav>

      <AnimatePresence>
        {menuOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.4 }}
            className="fixed inset-0 z-40 bg-[oklch(0.06_0_0)] flex flex-col items-center justify-center"
          >
            <nav className="flex flex-col items-center gap-10">
              {navLinks.map((link, i) => (
                <motion.div
                  key={link.to}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: i * 0.08, duration: 0.4 }}
                >
                  <Link
                    to={link.to}
                    data-ocid="nav.link"
                    style={{
                      fontFamily: "'Cormorant Garamond', serif",
                      letterSpacing: "0.1em",
                    }}
                    className={`text-4xl font-light transition-colors duration-300 ${pathname === link.to ? "text-[var(--gold)]" : "text-foreground hover:text-[var(--gold)]"}`}
                  >
                    {link.label}
                  </Link>
                </motion.div>
              ))}
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
