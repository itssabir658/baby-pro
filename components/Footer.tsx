import { Facebook, Instagram, Music2, Youtube } from "lucide-react";
import { Container } from "./ui/Container";

const footerLinks = {
  Shop: ["All Products", "Bundles", "Gift Cards", "Reviews"],
  Support: ["Shipping", "Returns & Exchanges", "Warranty", "Contact Us"],
  Company: ["Our Story", "Privacy Policy", "Terms of Service", "Accessibility"],
};

const socials = [
  { icon: Instagram, label: "Instagram" },
  { icon: Facebook, label: "Facebook" },
  { icon: Music2, label: "TikTok" },
  { icon: Youtube, label: "YouTube" },
];

export function Footer() {
  return (
    <footer className="bg-ink pt-16 text-white/70">
      <Container>
        <div className="grid gap-10 pb-12 sm:grid-cols-2 lg:grid-cols-[1.4fr_repeat(3,1fr)]">
          <div>
            <p className="font-display text-xl font-bold text-white">
              nest<span className="text-primary">warm</span>
            </p>
            <p className="mt-3 max-w-xs text-sm leading-relaxed">
              Thoughtfully engineered feeding essentials for parents who
              refuse to compromise on safety, or sleep.
            </p>
            <div className="mt-5 flex gap-3">
              {socials.map(({ icon: Icon, label }) => (
                <a
                  key={label}
                  href="#"
                  aria-label={label}
                  className="flex h-9 w-9 items-center justify-center rounded-full border border-white/15 transition-colors hover:border-primary hover:text-primary"
                >
                  <Icon size={16} />
                </a>
              ))}
            </div>
          </div>

          {Object.entries(footerLinks).map(([heading, links]) => (
            <div key={heading}>
              <p className="text-sm font-semibold text-white">{heading}</p>
              <ul className="mt-4 space-y-3">
                {links.map((link) => (
                  <li key={link}>
                    <a
                      href="#"
                      className="text-sm transition-colors hover:text-white"
                    >
                      {link}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="flex flex-col items-center justify-between gap-4 border-t border-white/10 py-6 text-xs sm:flex-row">
          <p>© {new Date().getFullYear()} Nestwarm. All rights reserved.</p>
          <p>Made with care for tired, wonderful parents everywhere.</p>
        </div>
      </Container>
    </footer>
  );
}
