import Link from "next/link";
import { profile } from "@/content/profile";
import { navLinks } from "@/content/site";

export function SiteFooter() {
  return (
    <footer className="relative z-10 border-t border-line px-4 py-8 pb-[max(2rem,env(safe-area-inset-bottom))] sm:px-5 sm:py-10 md:px-10">
      <div className="mx-auto flex w-full max-w-6xl flex-col gap-6 sm:gap-8 md:flex-row md:items-start md:justify-between">
        <div>
          <p className="display text-lg font-semibold text-fg">{profile.name}</p>
          <p className="mt-1 text-sm text-fg-muted">
            {profile.role} · {profile.tagline}
          </p>
          <p className="mt-3 text-xs text-fg-muted">Based in {profile.location}</p>
        </div>
        <div className="flex flex-col gap-4 sm:items-end">
          <div className="flex flex-wrap gap-x-4 gap-y-2 sm:justify-end">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="min-h-10 text-sm text-fg-muted transition hover:text-accent"
              >
                {link.label}
              </Link>
            ))}
          </div>
          <div className="flex flex-wrap gap-x-4 gap-y-2 text-sm text-fg-muted sm:justify-end">
            <a
              href={profile.linkedin}
              target="_blank"
              rel="noreferrer"
              className="min-h-10 transition hover:text-accent"
            >
              LinkedIn
            </a>
            <a
              href={profile.github}
              target="_blank"
              rel="noreferrer"
              className="min-h-10 transition hover:text-accent"
            >
              GitHub
            </a>
            <a
              href={`mailto:${profile.email}`}
              className="min-h-10 transition hover:text-accent"
            >
              Email
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
