"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X } from "lucide-react";
import { navLinks } from "@/content/site";
import { profile } from "@/content/profile";
import { cn } from "@/lib/utils";
import { MagneticLink } from "@/components/motion/MagneticLink";

function hashFromHref(href: string) {
  const i = href.indexOf("#");
  return i >= 0 ? href.slice(i) : "";
}

export function GlassNav() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const [activeHash, setActiveHash] = useState("");

  useEffect(() => {
    const sync = () => setActiveHash(window.location.hash || "");
    sync();
    window.addEventListener("hashchange", sync);

    const ids = navLinks
      .map((l) => hashFromHref(l.href).replace("#", ""))
      .filter(Boolean);

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((e) => e.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        if (visible[0]?.target.id) {
          setActiveHash(`#${visible[0].target.id}`);
        }
      },
      { rootMargin: "-35% 0px -45% 0px", threshold: [0.1, 0.4, 0.7] },
    );

    ids.forEach((id) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });

    return () => {
      window.removeEventListener("hashchange", sync);
      observer.disconnect();
    };
  }, [pathname]);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  return (
    <>
      <header className="pointer-events-none fixed top-3 right-0 left-0 z-50 flex justify-center px-3 pt-[env(safe-area-inset-top)] sm:top-4">
        <nav className="glass-strong pointer-events-auto flex w-full max-w-5xl items-center justify-between gap-3 rounded-full px-3 py-2 md:px-4">
          <MagneticLink
            href="/"
            className="display flex shrink-0 items-center gap-2 rounded-full py-1 pr-3 pl-1 text-sm font-semibold tracking-tight text-fg transition hover:text-accent"
          >
            <span className="relative h-8 w-8 overflow-hidden rounded-full border border-glass-border">
              <Image
                src={profile.photo}
                alt=""
                fill
                sizes="32px"
                className="object-cover object-[center_18%]"
              />
            </span>
            {profile.shortName}
          </MagneticLink>

          <div className="hidden items-center gap-0.5 lg:flex">
            {navLinks.map((link) => {
              const hash = hashFromHref(link.href);
              const active = pathname === "/" && activeHash === hash;
              return (
                <Link
                  key={link.href}
                  href={link.href}
                  className={cn(
                    "relative rounded-full px-2.5 py-1.5 text-[11px] uppercase tracking-[0.14em] transition",
                    active ? "text-accent" : "text-fg-muted hover:text-fg",
                  )}
                >
                  {active && (
                    <motion.span
                      layoutId="nav-pill"
                      className="absolute inset-0 rounded-full bg-accent-dim"
                      transition={{ type: "spring", stiffness: 380, damping: 30 }}
                    />
                  )}
                  <span className="relative z-10">{link.label}</span>
                </Link>
              );
            })}
          </div>

          <button
            type="button"
            aria-label={open ? "Close menu" : "Open menu"}
            className="flex h-11 w-11 items-center justify-center rounded-full text-fg lg:hidden"
            onClick={() => setOpen((v) => !v)}
          >
            {open ? <X size={18} /> : <Menu size={18} />}
          </button>
        </nav>
      </header>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-40 bg-bg/85 backdrop-blur-xl lg:hidden"
          >
            <motion.div
              initial={{ y: 24, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              exit={{ y: 16, opacity: 0 }}
              transition={{ duration: 0.35 }}
              className="flex h-full flex-col justify-center gap-1 px-6 pt-[env(safe-area-inset-top)] pb-[env(safe-area-inset-bottom)] sm:px-8"
            >
              {navLinks.map((link, i) => {
                const hash = hashFromHref(link.href);
                const active = pathname === "/" && activeHash === hash;
                return (
                  <motion.div
                    key={link.href}
                    initial={{ opacity: 0, x: -12 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.04 * i }}
                  >
                    <Link
                      href={link.href}
                      onClick={() => setOpen(false)}
                      className={cn(
                        "display block min-h-12 py-2.5 text-2xl font-semibold sm:text-3xl",
                        active ? "text-accent" : "text-fg",
                      )}
                    >
                      {link.label}
                    </Link>
                  </motion.div>
                );
              })}
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
