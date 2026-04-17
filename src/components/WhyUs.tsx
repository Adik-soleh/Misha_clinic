"use client";

import { motion } from "framer-motion";
import { whyUsPoints } from "@/lib/data";

export function WhyUs() {
  return (
    <section id="why-us" className="py-24 md:py-32">
      <div className="mx-auto max-w-7xl px-6">
        <div className="grid md:grid-cols-2 gap-12 md:gap-16 items-start">
          <div className="md:sticky md:top-32">
            <div className="text-xs uppercase tracking-[0.2em] text-rose-500 font-medium mb-3">
              Mengapa Ermedika
            </div>
            <h2 className="text-3xl md:text-5xl font-semibold tracking-tight text-charcoal-800">
              Komitmen pada<br />
              <span className="bg-gradient-to-r from-rose-500 to-gold-400 bg-clip-text text-transparent">
                hasil yang nyata.
              </span>
            </h2>
            <p className="mt-5 text-charcoal-600 leading-relaxed max-w-md">
              Kami memadukan keahlian medis, teknologi terkini, dan produk
              premium untuk merawat kulitmu secara menyeluruh.
            </p>
          </div>

          <div className="space-y-4">
            {whyUsPoints.map((p, i) => (
              <motion.div
                key={p.title}
                initial={{ opacity: 0, x: 30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, margin: "-50px" }}
                transition={{ duration: 0.5, delay: i * 0.1 }}
                className="group rounded-3xl glass p-6 md:p-7 hover:shadow-lg transition-shadow"
              >
                <div className="flex items-start gap-5">
                  <div className="shrink-0 h-12 w-12 rounded-2xl bg-gradient-to-br from-rose-200 to-gold-200 flex items-center justify-center text-2xl">
                    {p.icon}
                  </div>
                  <div>
                    <div className="font-semibold text-lg text-charcoal-800">
                      {p.title}
                    </div>
                    <p className="mt-1.5 text-sm text-charcoal-600 leading-relaxed">
                      {p.description}
                    </p>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
