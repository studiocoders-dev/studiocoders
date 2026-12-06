import React from "react";

interface SocialLink {
  name: string;
  href: string;
  ariaLabel: string;
  icon: React.ReactNode;
}

const SOCIAL_LINKS: SocialLink[] = [
  {
    name: "GitHub",
    href: "https://github.com/studiocoders-dev",
    ariaLabel: "GitHub de Studio Coders",
    icon: (
      <svg
        viewBox="0 0 24 24"
        fill="currentColor"
        className="h-4 w-4"
        aria-hidden="true"
        focusable="false"
      >
        <path d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.53 1.032 1.53 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0 1 12 6.844a9.59 9.59 0 0 1 2.504.337c1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.02 10.02 0 0 0 22 12.017C22 6.484 17.522 2 12 2Z" />
      </svg>
    ),
  },
  {
    name: "LinkedIn",
    href: "https://www.linkedin.com/company/studiocoders-dev",
    ariaLabel: "LinkedIn de Studio Coders",
    icon: (
      <svg
        viewBox="0 0 24 24"
        fill="currentColor"
        className="h-4 w-4"
        aria-hidden="true"
        focusable="false"
      >
        <path d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.28 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.75M6.88 8.56a1.68 1.68 0 0 0 1.68-1.68c0-.93-.75-1.69-1.68-1.69a1.69 1.69 0 0 0-1.69 1.69c0 .93.76 1.68 1.69 1.68m1.39 9.94v-8.37H5.5v8.37h2.77Z" />
      </svg>
    ),
  },
  {
    name: "Instagram",
    href: "https://www.instagram.com/studiocoders.dev/",
    ariaLabel: "Instagram de Studio Coders",
    icon: (
      <svg
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinecap="round"
        strokeLinejoin="round"
        className="h-4 w-4"
        aria-hidden="true"
        focusable="false"
      >
        <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
        <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37Z" />
        <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
      </svg>
    ),
  },
  {
    name: "TikTok",
    href: "https://www.tiktok.com/@studio.coders.dev",
    ariaLabel: "TikTok de Studio Coders",
    icon: (
      <svg
        viewBox="0 0 24 24"
        fill="currentColor"
        className="h-4 w-4"
        aria-hidden="true"
        focusable="false"
      >
        <path d="M19.59 6.69a4.83 4.83 0 0 1-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 0 1-2.88 2.5 2.89 2.89 0 0 1-2.89-2.89 2.89 2.89 0 0 1 2.89-2.89c.28 0 .54.04.79.1V9.01a6.27 6.27 0 0 0-.79-.05 6.34 6.34 0 0 0-6.34 6.34 6.34 6.34 0 0 0 6.34 6.34 6.34 6.34 0 0 0 6.33-6.34V8.69a8.18 8.18 0 0 0 4.78 1.52V6.76a4.85 4.85 0 0 1-1.01-.07Z" />
      </svg>
    ),
  },
  {
    name: "YouTube",
    href: "https://www.youtube.com/@studiocoders_dev",
    ariaLabel: "YouTube de Studio Coders",
    icon: (
      <svg
        viewBox="0 0 24 24"
        fill="currentColor"
        className="h-4 w-4"
        aria-hidden="true"
        focusable="false"
      >
        <path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814ZM9.545 15.568V8.432L15.818 12l-6.273 3.568Z" />
      </svg>
    ),
  },
  {
    name: "Facebook",
    href: "https://www.facebook.com/profile.php?id=61596931944110",
    ariaLabel: "Facebook de Studio Coders",
    icon: (
      <svg
        viewBox="0 0 24 24"
        fill="currentColor"
        className="h-4 w-4"
        aria-hidden="true"
        focusable="false"
      >
        <path d="M22 12c0-5.523-4.477-10-10-10S2 6.477 2 12c0 4.991 3.657 9.128 8.438 9.878v-6.987h-2.54V12h2.54V9.797c0-2.506 1.492-3.89 3.777-3.89 1.094 0 2.238.195 2.238.195v2.46h-1.26c-1.243 0-1.63.771-1.63 1.562V12h2.773l-.443 2.89h-2.33v6.988C18.343 21.128 22 16.991 22 12Z" />
      </svg>
    ),
  },
];

export function Footer() {
  return (
    <footer className="border-t border-[#2e3340]/60 bg-[#14161c] py-14 text-xs font-mono text-[#9ea5b8]">
      <div className="mx-auto max-w-6xl px-5 sm:px-8 sc-fade-up">
        <div className="flex flex-col gap-8 sm:flex-row sm:items-center sm:justify-between">
          {/* Logo & Tagline */}
          <div className="space-y-2">
            <div className="flex items-center gap-2 text-sm font-semibold text-[#edeff4]">
              <span className="h-2 w-2 rounded-full bg-[#818cf8]" />
              studiocoders<span className="text-[#818cf8]">.dev</span>
            </div>
            <p className="text-[#949aab]">
              Santiago, Chile · Trabajamos con toda Latinoamérica
            </p>
          </div>

          {/* Legal and B2B Attribution */}
          <div className="text-left sm:text-right space-y-1">
            <p className="text-[#edeff4] font-medium font-mono text-xs">
              Studio Coders Dev
            </p>
            <p className="text-[11px] text-[#9ea5b8]">
              Operado por JESUS LEON SOLUCIONES INFORMÁTICAS E.I.R.L. (RUT: 77.709.717-2)
            </p>
            <p className="text-[11px] text-[#949aab]">
              Contratos internacionales de exportación · Facturación B2B en USD
            </p>
          </div>
        </div>

        <div className="mt-10 pt-6 border-t border-[#2e3340]/40 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between text-[11px]">
          <div>
            © 2026 Studio Coders. Todos los derechos reservados.
          </div>
          <div className="flex flex-wrap items-center gap-4 sm:gap-5">
            <nav
              aria-label="Redes sociales de Studio Coders"
              className="flex flex-wrap items-center gap-2"
            >
              {SOCIAL_LINKS.map((social) => (
                <a
                  key={social.name}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={social.ariaLabel}
                  title={social.name}
                  className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-[#2e3340]/60 bg-[#1c1f28]/50 text-[#9ea5b8] transition-colors hover:border-[#818cf8]/50 hover:text-[#edeff4] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#818cf8]"
                >
                  {social.icon}
                </a>
              ))}
            </nav>
            <a
              href="mailto:contacto@studiocoders.dev"
              className="sc-nav-link hover:text-[#edeff4] transition-colors"
            >
              contacto@studiocoders.dev
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
