import { Link } from "@tanstack/react-router";

export default function Footer() {
  const year = new Date().getFullYear();
  const caffeineLink = `https://caffeine.ai?utm_source=caffeine-footer&utm_medium=referral&utm_content=${encodeURIComponent(window.location.hostname)}`;

  return (
    <footer className="border-t border-[oklch(0.22_0_0)] bg-[oklch(0.07_0_0)]">
      <div className="section-container py-16">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
          <div>
            <div className="mb-4">
              <div
                style={{
                  fontFamily: "'Cormorant Garamond', serif",
                  letterSpacing: "0.3em",
                }}
                className="text-3xl font-light text-foreground"
              >
                MADS
              </div>
              <div
                style={{
                  fontFamily: "'Jost', sans-serif",
                  letterSpacing: "0.4em",
                }}
                className="text-[9px] font-medium uppercase text-[var(--gold)]"
              >
                CREATIONS
              </div>
            </div>
            <p
              className="text-sm text-[var(--text-secondary)] leading-relaxed"
              style={{ fontFamily: "'Jost', sans-serif" }}
            >
              Crafting Spaces of Distinction
              <br />
              Gurgaon, India
            </p>
          </div>

          <div>
            <h3 className="label-caps mb-6">Quick Links</h3>
            <ul className="space-y-3">
              {(
                [
                  { label: "About Us", to: "/about" },
                  { label: "Services", to: "/services" },
                  { label: "Portfolio", to: "/portfolio" },
                  { label: "Our Process", to: "/process" },
                  { label: "Testimonials", to: "/testimonials" },
                  { label: "Contact", to: "/contact" },
                ] as const
              ).map((link) => (
                <li key={link.to}>
                  <Link
                    to={link.to}
                    className="text-sm text-[oklch(0.55_0.005_80)] hover:text-[var(--gold)] transition-colors duration-400"
                    style={{ fontFamily: "'Jost', sans-serif" }}
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="label-caps mb-6">Contact</h3>
            <address
              className="not-italic space-y-3 text-sm text-[oklch(0.55_0.005_80)]"
              style={{ fontFamily: "'Jost', sans-serif" }}
            >
              <p>Gurgaon, Haryana, India</p>
              <p>
                <a
                  href="tel:+919876543210"
                  className="hover:text-[var(--gold)] transition-colors duration-400"
                >
                  +91 98765 43210
                </a>
              </p>
              <p>
                <a
                  href="mailto:hello@madscreations.in"
                  className="hover:text-[var(--gold)] transition-colors duration-400"
                >
                  hello@madscreations.in
                </a>
              </p>
            </address>
          </div>
        </div>

        <div className="mt-16 pt-8 border-t border-[oklch(0.18_0_0)] flex flex-col md:flex-row items-center justify-between gap-4">
          <p
            className="text-xs text-[oklch(0.40_0_0)]"
            style={{ fontFamily: "'Jost', sans-serif", letterSpacing: "0.1em" }}
          >
            © {year} MADS Creations. All Rights Reserved.
          </p>
          <a
            href={caffeineLink}
            target="_blank"
            rel="noopener noreferrer"
            className="text-xs text-[oklch(0.40_0_0)] hover:text-[oklch(0.55_0_0)] transition-colors duration-400"
            style={{ fontFamily: "'Jost', sans-serif" }}
          >
            Built with ♥ using caffeine.ai
          </a>
        </div>
      </div>
    </footer>
  );
}
