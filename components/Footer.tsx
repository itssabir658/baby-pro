import { Instagram, Facebook } from "lucide-react";
import { Container } from "./ui/Container";

const links = ["Shipping", "Returns", "Privacy", "Terms", "Contact"];
const socials = [
  { icon: Instagram, label: "Instagram" },
  { icon: Facebook, label: "Facebook" },
];

export function Footer() {
  return (
    <footer className="border-t border-ink/8 bg-ink py-10 text-white/60">
      <Container className="flex flex-col items-center gap-6 text-center sm:flex-row sm:justify-between sm:text-left">
        <p className="font-display text-base font-bold text-white">
          nestwarm
        </p>

        <nav
          className="flex flex-wrap items-center justify-center gap-x-6 gap-y-2 text-sm"
          aria-label="Footer"
        >
          {links.map((link) => (
            <a key={link} href="#" className="transition-colors hover:text-white">
              {link}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-3">
          {socials.map(({ icon: Icon, label }) => (
            <a
              key={label}
              href="#"
              aria-label={label}
              className="flex h-8 w-8 items-center justify-center rounded-full border border-white/15 transition-colors hover:border-white/40 hover:text-white"
            >
              <Icon size={14} />
            </a>
          ))}
        </div>
      </Container>

      <p className="mt-8 text-center text-xs text-white/30">
        © {new Date().getFullYear()} Nestwarm. All rights reserved.
      </p>
    </footer>
  );
}
