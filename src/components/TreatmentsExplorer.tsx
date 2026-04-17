"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Clock, Check, ArrowRight, Search } from "lucide-react";
import type { Treatment } from "@/types";
import { cn } from "@/lib/utils";
import { TreatmentBookingForm } from "./TreatmentBookingForm";

type Category = { id: string; title: string; titleEn: string };

type Item = Treatment & {
  categoryId: string;
  categoryTitle: string;
  categoryTitleEn: string;
};

export function TreatmentsExplorer({
  categories,
  items,
}: {
  categories: Category[];
  items: Item[];
}) {
  const [active, setActive] = useState("all");
  const [query, setQuery] = useState("");
  const [booking, setBooking] = useState<string | null>(null);

  const filtered = useMemo(() => {
    const byCat = active === "all" ? items : items.filter((i) => i.categoryId === active);
    const q = query.trim().toLowerCase();
    if (!q) return byCat;
    return byCat.filter(
      (i) =>
        i.name.toLowerCase().includes(q) ||
        i.description.toLowerCase().includes(q) ||
        i.benefits.some((b) => b.toLowerCase().includes(q))
    );
  }, [active, items, query]);

  return (
    <section className="pb-24">
      <div className="mx-auto max-w-6xl px-6">
        <div className="sticky top-20 z-20 -mx-6 px-6 py-4 glass border-y border-cream-200 mb-10">
          <div className="flex flex-col md:flex-row gap-4 md:items-center">
            <div className="relative flex-1">
              <Search
                size={16}
                className="absolute left-4 top-1/2 -translate-y-1/2 text-muted-500"
              />
              <input
                type="text"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Cari treatment, manfaat, kondisi kulit..."
                className="w-full rounded-full border border-cream-200 bg-white/80 pl-11 pr-4 py-2.5 text-sm text-charcoal-800 placeholder:text-muted-400 focus:outline-none focus:border-rose-400 focus:ring-2 focus:ring-rose-200"
              />
            </div>
            <div className="text-xs text-muted-500 md:shrink-0">
              {filtered.length} treatment
            </div>
          </div>

          <div className="mt-4 flex gap-2 overflow-x-auto pb-1">
            {categories.map((c) => (
              <button
                key={c.id}
                onClick={() => setActive(c.id)}
                className={cn(
                  "shrink-0 rounded-full px-4 py-2 text-sm font-medium transition-all border",
                  active === c.id
                    ? "bg-charcoal-800 text-cream-50 border-charcoal-800"
                    : "bg-white/60 text-charcoal-700 border-cream-200 hover:border-rose-300"
                )}
              >
                {c.title}
              </button>
            ))}
          </div>
        </div>

        <motion.div layout className="grid md:grid-cols-2 gap-5">
          <AnimatePresence mode="popLayout">
            {filtered.map((t) => (
              <motion.div
                layout
                key={`${t.categoryId}-${t.id}`}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.96 }}
                transition={{ duration: 0.3 }}
                className="group rounded-3xl glass p-6 md:p-7 hover:shadow-xl transition-shadow flex flex-col"
              >
                <div className="flex items-start justify-between gap-3 mb-3">
                  <Link
                    href={`/skin/${t.categoryId}`}
                    className="inline-flex items-center gap-1 rounded-full bg-rose-100 text-rose-700 px-3 py-1 text-[11px] font-medium hover:bg-rose-200 transition-colors"
                  >
                    {t.categoryTitle}
                  </Link>
                  <span className="text-sm font-semibold text-rose-600 whitespace-nowrap">
                    {t.priceDisplay}
                  </span>
                </div>

                <h3 className="text-xl font-semibold text-charcoal-800 group-hover:text-rose-600 transition-colors">
                  {t.name}
                </h3>

                <div className="mt-1.5 flex items-center gap-1 text-xs text-muted-500">
                  <Clock size={12} /> {t.duration}
                </div>

                <p className="mt-3 text-sm text-charcoal-700 leading-relaxed flex-1">
                  {t.description}
                </p>

                <div className="mt-4 flex flex-wrap gap-1.5">
                  {t.benefits.slice(0, 3).map((b) => (
                    <span
                      key={b}
                      className="inline-flex items-center gap-1 rounded-full bg-cream-100 px-2.5 py-1 text-[11px] text-charcoal-700"
                    >
                      <Check size={10} className="text-rose-500" /> {b}
                    </span>
                  ))}
                </div>

                <div className="mt-5 flex gap-2">
                  <Link
                    href={`/skin/${t.categoryId}`}
                    className="inline-flex items-center justify-center gap-1 rounded-full border border-charcoal-700/15 text-charcoal-800 px-4 py-2 text-sm font-medium hover:bg-cream-100 transition-colors"
                  >
                    Detail
                  </Link>
                  <button
                    onClick={() => setBooking(t.name)}
                    className="flex-1 inline-flex items-center justify-center gap-1.5 rounded-full bg-charcoal-800 text-cream-50 px-4 py-2 text-sm font-medium hover:bg-rose-600 transition-colors"
                  >
                    Book
                    <ArrowRight size={14} />
                  </button>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>

        {filtered.length === 0 && (
          <div className="text-center py-24 text-charcoal-600">
            Tidak ada treatment yang cocok. Coba kata kunci lain.
          </div>
        )}
      </div>

      <TreatmentBookingForm
        treatmentName={booking}
        onClose={() => setBooking(null)}
      />
    </section>
  );
}
