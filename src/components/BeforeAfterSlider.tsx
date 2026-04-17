"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronLeft, ChevronRight } from "lucide-react";
import type { BeforeAfterCase } from "@/types";

export function BeforeAfterSlider({ cases }: { cases: BeforeAfterCase[] }) {
  const [index, setIndex] = useState(0);

  if (cases.length === 0) return null;

  const go = (dir: number) => {
    setIndex((i) => (i + dir + cases.length) % cases.length);
  };

  const current = cases[index];

  return (
    <div className="rounded-[2.5rem] glass p-6 md:p-10">
      <div className="flex items-center justify-between mb-6">
        <div>
          <div className="text-xs uppercase tracking-[0.2em] text-rose-500 font-medium mb-1">
            Dokumentasi
          </div>
          <h3 className="text-xl md:text-2xl font-semibold text-charcoal-800">
            Before & After
          </h3>
        </div>
        <div className="text-xs text-muted-500">
          {index + 1} / {cases.length}
        </div>
      </div>

      <div className="relative">
        <AnimatePresence mode="wait">
          <motion.div
            key={current.id}
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -20 }}
            transition={{ duration: 0.35 }}
            className="grid grid-cols-2 gap-3 md:gap-4"
          >
            <Pane label="Before" src={current.before} />
            <Pane label="After" src={current.after} accent />
          </motion.div>
        </AnimatePresence>

        {cases.length > 1 && (
          <>
            <button
              onClick={() => go(-1)}
              aria-label="Previous"
              className="absolute left-2 top-1/2 -translate-y-1/2 h-10 w-10 md:h-11 md:w-11 rounded-full bg-cream-50/90 hover:bg-rose-500 hover:text-cream-50 shadow-lg flex items-center justify-center transition-colors"
            >
              <ChevronLeft size={20} />
            </button>
            <button
              onClick={() => go(1)}
              aria-label="Next"
              className="absolute right-2 top-1/2 -translate-y-1/2 h-10 w-10 md:h-11 md:w-11 rounded-full bg-cream-50/90 hover:bg-rose-500 hover:text-cream-50 shadow-lg flex items-center justify-center transition-colors"
            >
              <ChevronRight size={20} />
            </button>
          </>
        )}
      </div>

      <div className="mt-5 flex items-center justify-between gap-4">
        <p className="text-sm text-charcoal-700 flex-1">{current.caption}</p>
        <div className="flex gap-1.5 shrink-0">
          {cases.map((c, i) => (
            <button
              key={c.id}
              onClick={() => setIndex(i)}
              aria-label={`Go to ${i + 1}`}
              className={`h-1.5 rounded-full transition-all ${
                i === index ? "w-6 bg-rose-500" : "w-1.5 bg-cream-300"
              }`}
            />
          ))}
        </div>
      </div>
    </div>
  );
}

function Pane({ label, src, accent }: { label: string; src: string; accent?: boolean }) {
  return (
    <div className="relative overflow-hidden rounded-2xl bg-cream-100 aspect-[4/5]">
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src={src}
        alt={label}
        className="absolute inset-0 h-full w-full object-cover"
        loading="lazy"
      />
      <div
        className={`absolute top-3 left-3 rounded-full px-3 py-1 text-xs font-medium ${
          accent
            ? "bg-rose-500 text-cream-50"
            : "bg-cream-50/90 text-charcoal-800"
        }`}
      >
        {label}
      </div>
    </div>
  );
}
