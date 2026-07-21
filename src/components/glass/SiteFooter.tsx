import Link from "next/link";
import { profile } from "@/content/profile";
import { navLinks } from "@/content/site";

export function SiteFooter() {
  return (
    <footer className="relative z-10 border-t border-glass-border/50 px-5 py-10 md:px-10">
      <div className="mx-auto flex w-full max-w-6xl flex-col gap-8 md:flex-row md:items-start md:justify-between">
        <div>
          <p className="display text-lg font-semibold text-fg">{profile.name}</p>
          <p className="mt-1 max-w-sm text-sm text-fg-muted">{profile.tagline}</p>
          <p className="mt-3 text-xs text-fg-muted">
            Based in {profile.location} · Born {profile.bornLabel}
          </p>
        </div>
        <div className="flex flex-wrap gap-x-4 gap-y-2">
          {navLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="text-sm text-fg-muted transition hover:text-accent"
            >
              {link.label}
            </Link>
          ))}
        </div>
      </div>
    </footer>
  );
}
