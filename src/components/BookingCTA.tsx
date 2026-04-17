"use client";

import { motion } from "framer-motion";
import { ArrowRight, Sparkles } from "lucide-react";
import { buildWhatsAppMessage, WHATSAPP_NUMBER } from "@/lib/utils";

export function BookingCTA() {
  const href = `https://wa.me/${WHATSAPP_NUMBER}?text=${buildWhatsAppMessage({})}`;
  return (
    <section id="booking" className="py-24 md:py-32">
      <div className="mx-auto max-w-5xl px-6">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="relative overflow-hidden rounded-[2.5rem] bg-gradient-to-br from-rose-500 via-rose-400 to-gold-400 p-10 md:p-16 text-cream-50"
        >
          <div className="absolute -top-20 -right-20 h-64 w-64 rounded-full bg-white/10 blur-2xl" />
          <div className="absolute -bottom-20 -left-10 h-56 w-56 rounded-full bg-charcoal-800/20 blur-3xl" />

          <div className="relative max-w-2xl">
            <div className="inline-flex items-center gap-2 rounded-full bg-white/20 backdrop-blur px-4 py-1.5 text-xs font-medium mb-5">
              <Sparkles size={14} />
              Konsultasi Sekarang
            </div>
            <h2 className="text-3xl md:text-5xl font-semibold tracking-tight leading-tight">
              Siap untuk kulit yang lebih sehat?
            </h2>
            <p className="mt-5 text-cream-50/90 leading-relaxed max-w-lg">
              Chat dokter kami langsung via WhatsApp. Gratis konsultasi awal
              untuk menentukan treatment terbaik.
            </p>

            <div className="mt-8 flex flex-col sm:flex-row gap-3">
              <a
                href={href}
                target="_blank"
                rel="noopener noreferrer"
                className="group inline-flex items-center justify-center gap-2 rounded-full bg-charcoal-800 text-cream-50 px-7 py-3.5 font-medium hover:bg-charcoal-700 transition-colors"
              >
                Chat WhatsApp
                <ArrowRight size={16} className="transition-transform group-hover:translate-x-1" />
              </a>
              <a
                href="#doctors"
                className="inline-flex items-center justify-center rounded-full bg-white/20 backdrop-blur border border-white/30 text-cream-50 px-7 py-3.5 font-medium hover:bg-white/30 transition-colors"
              >
                Pilih Jadwal
              </a>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
