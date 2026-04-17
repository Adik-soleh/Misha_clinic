"use client";

import { motion } from "framer-motion";
import { Clock, ArrowRight } from "lucide-react";
import { articles } from "@/lib/data";

export function Articles() {
  return (
    <section id="articles" className="py-24 md:py-32">
      <div className="mx-auto max-w-7xl px-6">
        <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-6 mb-14">
          <div className="max-w-2xl">
            <div className="text-xs uppercase tracking-[0.2em] text-rose-500 font-medium mb-3">
              Edukasi
            </div>
            <h2 className="text-3xl md:text-5xl font-semibold tracking-tight text-charcoal-800">
              Artikel dari dokter kami.
            </h2>
          </div>
          <a
            href="#"
            className="inline-flex items-center gap-1 text-sm font-medium text-rose-600 hover:text-rose-700"
          >
            Semua artikel <ArrowRight size={14} />
          </a>
        </div>

        <div className="grid md:grid-cols-3 gap-6">
          {articles.map((a, i) => (
            <motion.a
              key={a.id}
              href={`/blog/${a.slug}`}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              className="group rounded-3xl glass overflow-hidden hover:shadow-xl transition-shadow"
            >
              <div className="aspect-[16/10] bg-gradient-to-br from-rose-200 via-cream-100 to-gold-200 relative overflow-hidden">
                <div className="absolute inset-0 flex items-center justify-center text-6xl text-charcoal-700/10 font-semibold">
                  ✦
                </div>
                <div className="absolute top-4 left-4 rounded-full bg-cream-50/90 px-3 py-1 text-xs font-medium text-charcoal-800">
                  {a.category}
                </div>
              </div>
              <div className="p-6">
                <h3 className="font-semibold text-lg text-charcoal-800 leading-snug group-hover:text-rose-600 transition-colors">
                  {a.title}
                </h3>
                <p className="mt-3 text-sm text-charcoal-600 leading-relaxed line-clamp-2">
                  {a.excerpt}
                </p>
                <div className="mt-5 flex items-center justify-between text-xs text-muted-500">
                  <span>{a.author.split(",")[0]}</span>
                  <span className="flex items-center gap-1">
                    <Clock size={12} /> {a.readTime} min
                  </span>
                </div>
              </div>
            </motion.a>
          ))}
        </div>
      </div>
    </section>
  );
}
