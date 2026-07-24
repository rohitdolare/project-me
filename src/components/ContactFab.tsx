"use client";

import { useEffect, useId, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Mail, MessageCircle, Phone, X } from "lucide-react";
import { profile } from "@/content/profile";
import { cn } from "@/lib/utils";

const actions = [
  {
    id: "whatsapp",
    label: "WhatsApp",
    href: `https://wa.me/${profile.phoneE164.replace("+", "")}`,
    icon: MessageCircle,
    className: "bg-[#25D366] text-white hover:brightness-110",
  },
  {
    id: "call",
    label: "Call",
    href: `tel:${profile.phoneE164}`,
    icon: Phone,
    className: "bg-accent text-bg hover:brightness-110",
  },
  {
    id: "email",
    label: "Email",
    href: `mailto:${profile.email}`,
    icon: Mail,
    className: "bg-bg-elevated text-fg border border-glass-border hover:border-accent/40 hover:text-accent",
  },
] as const;

export function ContactFab() {
  const [open, setOpen] = useState(false);
  const rootRef = useRef<HTMLDivElement>(null);
  const labelId = useId();

  useEffect(() => {
    if (!open) return;

    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };
    const onPointer = (e: MouseEvent | TouchEvent) => {
      const target = e.target as Node | null;
      if (target && rootRef.current && !rootRef.current.contains(target)) {
        setOpen(false);
      }
    };

    window.addEventListener("keydown", onKey);
    document.addEventListener("mousedown", onPointer);
    document.addEventListener("touchstart", onPointer);
    return () => {
      window.removeEventListener("keydown", onKey);
      document.removeEventListener("mousedown", onPointer);
      document.removeEventListener("touchstart", onPointer);
    };
  }, [open]);

  return (
    <div
      ref={rootRef}
      className="pointer-events-none fixed bottom-[max(1.25rem,env(safe-area-inset-bottom))] right-[max(1rem,env(safe-area-inset-right))] z-[60] flex flex-col items-end gap-3"
    >
      <AnimatePresence>
        {open && (
          <motion.div
            key="actions"
            role="menu"
            aria-labelledby={labelId}
            initial={{ opacity: 0, y: 12, scale: 0.94 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 8, scale: 0.96 }}
            transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
            className="pointer-events-auto flex flex-col items-end gap-2"
          >
            {actions.map((action, i) => {
              const Icon = action.icon;
              return (
                <motion.a
                  key={action.id}
                  role="menuitem"
                  href={action.href}
                  target={action.id === "whatsapp" ? "_blank" : undefined}
                  rel={action.id === "whatsapp" ? "noreferrer" : undefined}
                  initial={{ opacity: 0, x: 16 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: 10 }}
                  transition={{
                    delay: 0.04 * (actions.length - 1 - i),
                    duration: 0.22,
                    ease: [0.22, 1, 0.36, 1],
                  }}
                  className={cn(
                    "inline-flex min-h-11 items-center gap-2 rounded-full px-4 py-2.5 text-sm font-medium shadow-lg shadow-black/30",
                    action.className,
                  )}
                  onClick={() => setOpen(false)}
                >
                  <Icon size={16} aria-hidden />
                  {action.label}
                </motion.a>
              );
            })}
          </motion.div>
        )}
      </AnimatePresence>

      <div className="pointer-events-auto relative">
        <span
          aria-hidden
          className={cn(
            "contact-fab-pulse absolute inset-0 rounded-full bg-accent/40",
            open && "hidden",
          )}
        />
        <motion.button
          id={labelId}
          type="button"
          aria-label={open ? "Close contact options" : "Contact me"}
          aria-expanded={open}
          aria-haspopup="menu"
          onClick={() => setOpen((v) => !v)}
          whileTap={{ scale: 0.94 }}
          animate={{ rotate: open ? 45 : 0 }}
          transition={{ type: "spring", stiffness: 380, damping: 22 }}
          className={cn(
            "relative flex h-14 w-14 items-center justify-center rounded-full border border-accent/30 bg-accent text-bg shadow-[0_12px_40px_rgba(0,0,0,0.45)] transition hover:brightness-110",
            open && "bg-bg-elevated text-fg border-glass-border",
          )}
        >
          {open ? <X size={22} strokeWidth={2.25} /> : <MessageCircle size={22} strokeWidth={2.25} />}
        </motion.button>
      </div>
    </div>
  );
}
