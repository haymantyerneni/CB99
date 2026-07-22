import Link from "next/link";
import { Logo } from "./Logo";

function FacebookIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className="h-4 w-4">
      <path d="M22 12.06C22 6.505 17.523 2 12 2S2 6.505 2 12.06c0 5.02 3.657 9.184 8.438 9.94v-7.03H7.898v-2.91h2.54V9.845c0-2.507 1.492-3.89 3.777-3.89 1.094 0 2.238.195 2.238.195v2.46h-1.26c-1.243 0-1.63.771-1.63 1.562v1.878h2.773l-.443 2.91h-2.33V22c4.78-.756 8.437-4.92 8.437-9.94Z" />
    </svg>
  );
}

function LinkedinIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className="h-4 w-4">
      <path d="M20.45 20.45h-3.56v-5.57c0-1.33-.02-3.04-1.85-3.04-1.85 0-2.14 1.45-2.14 2.94v5.67H9.34V9h3.42v1.56h.05c.48-.9 1.64-1.85 3.38-1.85 3.6 0 4.27 2.37 4.27 5.46v6.28ZM5.34 7.43a2.07 2.07 0 1 1 0-4.13 2.07 2.07 0 0 1 0 4.13ZM7.12 20.45H3.56V9h3.56v11.45Z" />
    </svg>
  );
}

const COLUMNS = [
  {
    title: "Services",
    links: [
      { label: "VPS Hosting", href: "/#services" },
      { label: "Dedicated Servers", href: "/#services" },
      { label: "Cloud Storage", href: "/#services" },
      { label: "CCTV Cloud Storage", href: "/#services" },
      { label: "Backup & Recovery", href: "/#services" },
      { label: "Managed IT Services", href: "/#services" },
      { label: "Security Operations Center", href: "/#security" },
      { label: "Cybersecurity Consulting", href: "/#security" },
      { label: "Microsoft Licensing", href: "/#services" },
    ],
  },
  {
    title: "Company",
    links: [
      { label: "About Us", href: "/about" },
      { label: "Case Study", href: "/about#case-study" },
      { label: "Testimonials", href: "/about#testimonials" },
      { label: "Channel Partners", href: "/partners" },
      { label: "Pricing", href: "/#pricing" },
      { label: "Contact", href: "/#contact" },
      { label: "Client Portal", href: "https://portal.cloudbox99.com/" },
    ],
  },
];

export function Footer() {
  return (
    <footer className="relative border-t border-white/[0.06] py-16">
      <div className="mx-auto max-w-7xl px-6">
        <div className="grid grid-cols-1 gap-12 md:grid-cols-[1.3fr_1fr_1fr]">
          <div>
            <Logo tagline />
            <p className="mt-5 max-w-xs text-sm leading-relaxed text-muted">
              Enterprise cloud infrastructure and cybersecurity — VPS,
              dedicated servers, storage, backup, managed IT, and a 24/7 SOC —
              built for reliability and scale.
            </p>
            <div className="mt-6 flex items-center gap-3">
              <a
                href="https://www.facebook.com/cloudbox99/"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Cloudbox99 on Facebook"
                className="flex h-9 w-9 items-center justify-center rounded-full border border-white/10 text-muted transition-colors hover:border-white/30 hover:text-white"
              >
                <FacebookIcon />
              </a>
              <a
                href="https://in.linkedin.com/company/cloudbox99"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Cloudbox99 on LinkedIn"
                className="flex h-9 w-9 items-center justify-center rounded-full border border-white/10 text-muted transition-colors hover:border-white/30 hover:text-white"
              >
                <LinkedinIcon />
              </a>
            </div>
          </div>

          {COLUMNS.map((col) => (
            <div key={col.title}>
              <h4 className="font-display text-sm font-semibold text-white">{col.title}</h4>
              <ul className="mt-4 flex flex-col gap-3">
                {col.links.map((link) => (
                  <li key={link.label}>
                    <Link
                      href={link.href}
                      className="text-sm text-muted transition-colors hover:text-white"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="mt-14 flex flex-col items-center justify-between gap-4 border-t border-white/[0.06] pt-8 text-xs text-muted sm:flex-row">
          <p>© {new Date().getFullYear()} Cloudbox99. All rights reserved.</p>
          <p>Hyderabad, India · Multi-region infrastructure worldwide</p>
        </div>
      </div>
    </footer>
  );
}
