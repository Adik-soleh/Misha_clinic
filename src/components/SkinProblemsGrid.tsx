"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import { skinProblems } from "@/lib/data";

export function SkinProblemsGrid() {
  return (
    <section id="problems" className="relative py-24 md:py-32">
      <div className="mx-auto max-w-7xl px-6">
        <div className="max-w-2xl mb-14">
          <div className="text-xs uppercase tracking-[0.2em] text-rose-500 font-medium mb-3">
            Eksplorasi
          </div>
          <h2 className="text-3xl md:text-5xl font-semibold tracking-tight text-charcoal-800">
            Apa yang ingin kamu perbaiki?
          </h2>
          <p className="mt-4 text-charcoal-600 leading-relaxed">
            Pilih masalah kulit untuk melihat detail, dokumentasi before & after,
            serta rekomendasi treatment dari dokter kami.
          </p>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-5">
          {skinProblems.map((p, i) => (
            <motion.div
              key={p.id}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.5, delay: i * 0.04 }}
              whileHover={{ y: -6, scale: 1.02 }}
            >
              <Link
                href={`/skin/${p.id}`}
                className="group block h-full text-left rounded-3xl glass p-6 md:p-7 transition-shadow hover:shadow-xl"
                style={{ boxShadow: "0 4px 24px -8px rgba(125, 70, 55, 0.08)" }}
              >
                <div className="text-3xl md:text-4xl text-rose-400 mb-4 transition-transform group-hover:scale-110">
                  {p.icon}
                </div>
                <div className="font-semibold text-charcoal-800 text-lg">{p.titleId}</div>
                <div className="text-xs text-muted-500 mt-1">{p.title}</div>
                <div className="mt-4 text-xs text-charcoal-600 line-clamp-2 leading-relaxed">
                  {p.description}
                </div>
                <div className="mt-5 inline-flex items-center gap-1 text-xs font-medium text-rose-500 opacity-0 -translate-x-2 transition-all group-hover:opacity-100 group-hover:translate-x-0">
                  Lihat detail
                  <ArrowRight size={12} />
                </div>
              </Link>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
