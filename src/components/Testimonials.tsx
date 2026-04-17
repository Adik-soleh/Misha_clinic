"use client";

import { motion } from "framer-motion";
import { Star, Quote } from "lucide-react";
import { testimonials } from "@/lib/data";

export function Testimonials() {
  return (
    <section className="py-24 md:py-32 bg-charcoal-800 text-cream-50 overflow-hidden">
      <div className="mx-auto max-w-7xl px-6">
        <div className="max-w-2xl mb-14">
          <div className="text-xs uppercase tracking-[0.2em] text-rose-300 font-medium mb-3">
            Testimoni
          </div>
          <h2 className="text-3xl md:text-5xl font-semibold tracking-tight">
            Cerita dari pasien kami.
          </h2>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-5">
          {testimonials.map((t, i) => (
            <motion.div
              key={t.id}
              initial={{ opacity: 0, y: 28 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.5, delay: i * 0.08 }}
              className="relative rounded-3xl bg-charcoal-700/50 border border-rose-300/10 p-7 hover:border-rose-300/30 transition-colors"
            >
              <Quote size={28} className="text-rose-400/40 mb-4" />
              <p className="text-cream-100 leading-relaxed text-sm">
                {t.comment}
              </p>
              <div className="mt-5 flex gap-0.5">
                {Array.from({ length: t.rating }).map((_, idx) => (
                  <Star key={idx} size={14} className="fill-gold-400 text-gold-400" />
                ))}
              </div>
              <div className="mt-4 pt-4 border-t border-rose-300/10">
                <div className="font-medium text-cream-50">{t.name}</div>
                <div className="text-xs text-muted-400 mt-0.5">
                  {t.age} tahun · {t.treatment}
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
