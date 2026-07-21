"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X } from "lucide-react";
import { navLinks } from "@/content/site";
import { profile } from "@/content/profile";
import { cn } from "@/lib/utils";
import { MagneticLink } from "@/components/motion/MagneticLink";

export function GlassNav() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);

  return (
    <>
      <header className="fixed top-4 left-0 right-0 z-50 flex justify-center px-3 pointer-events-none">
        <nav className="glass-strong pointer-events-auto flex w-full max-w-5xl items-center justify-between gap-3 rounded-full px-3 py-2 md:px-4">
          <MagneticLink
            href="/"
            className="display shrink-0 rounded-full px-3 py-1.5 text-sm font-semibold tracking-tight text-fg transition hover:text-accent"
          >
            {profile.shortName}
          </MagneticLink>

          <div className="hidden items-center gap-0.5 lg:flex">
            {navLinks.map((link) => {
              const active = pathname === link.href;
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
            className="fixed inset-0 z-40 bg-bg/80 backdrop-blur-xl lg:hidden"
          >
            <motion.div
              initial={{ y: 24, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              exit={{ y: 16, opacity: 0 }}
              transition={{ duration: 0.35 }}
              className="flex h-full flex-col justify-center gap-2 px-8"
            >
              {navLinks.map((link, i) => (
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
                      "display block min-h-11 py-3 text-3xl font-semibold",
                      pathname === link.href ? "text-accent" : "text-fg",
                    )}
                  >
                    {link.label}
                  </Link>
                </motion.div>
              ))}
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
