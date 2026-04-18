"use client";

import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X } from "lucide-react";
import { cn } from "@/lib/utils";

const NAV_LINKS = [
  { href: "/", label: "Beranda" },
  { href: "/#problems", label: "Masalah Kulit" },
  { href: "/treatments", label: "Treatment" },
  { href: "/#doctors", label: "Dokter" },
  { href: "/about", label: "Tentang" },
  { href: "/#articles", label: "Artikel" },
];

export function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={cn(
        "fixed top-0 inset-x-0 z-40 transition-all duration-300",
        scrolled ? "py-3 glass shadow-sm" : "py-5 bg-transparent"
      )}
    >
      <div className="mx-auto max-w-7xl px-6 flex items-center justify-between">
        <a href="#" className="flex items-center gap-2 group">
          <motion.span
            initial={{ rotate: -10, scale: 0.9 }}
            animate={{ rotate: 0, scale: 1 }}
            transition={{ duration: 0.6 }}
            className="inline-flex h-9 w-9 items-center justify-center rounded-full bg-gradient-to-br from-rose-300 to-gold-400 text-charcoal-800 font-bold"
          >
            M
          </motion.span>
          <span className="font-semibold tracking-tight text-charcoal-800">
            Mishaclinic<span className="text-rose-500">.</span>
          </span>
        </a>

        <nav className="hidden md:flex items-center gap-8">
          {NAV_LINKS.map((l) => (
            <a
              key={l.href}
              href={l.href}
              className="text-sm text-charcoal-700 hover:text-rose-500 transition-colors relative group"
            >
              {l.label}
              <span className="absolute -bottom-1 left-0 h-px w-0 bg-rose-400 transition-all group-hover:w-full" />
            </a>
          ))}
        </nav>

        <a
          href="/#booking"
          className="hidden md:inline-flex items-center rounded-full bg-charcoal-800 text-cream-50 px-5 py-2.5 text-sm font-medium hover:bg-rose-600 transition-colors"
        >
          Konsultasi
        </a>

        <button
          className="md:hidden text-charcoal-800"
          onClick={() => setOpen((v) => !v)}
          aria-label="Toggle menu"
        >
          {open ? <X size={22} /> : <Menu size={22} />}
        </button>
      </div>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            className="md:hidden overflow-hidden glass mt-3"
          >
            <div className="px-6 py-4 flex flex-col gap-3">
              {NAV_LINKS.map((l) => (
                <a
                  key={l.href}
                  href={l.href}
                  onClick={() => setOpen(false)}
                  className="text-charcoal-700 py-2"
                >
                  {l.label}
                </a>
              ))}
              <a
                href="/#booking"
                onClick={() => setOpen(false)}
                className="mt-2 inline-flex items-center justify-center rounded-full bg-charcoal-800 text-cream-50 px-5 py-2.5 text-sm font-medium"
              >
                Konsultasi
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
