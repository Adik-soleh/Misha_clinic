"use client";

import { motion } from "framer-motion";
import { ArrowRight, Sparkles } from "lucide-react";
import { AutoCarousel, type CarouselItem } from "./AutoCarousel";

const HERO_SHOWCASE: CarouselItem[] = [
  {
    src: "https://picsum.photos/seed/ermedika-hero-1/1600/900",
    caption: "Klinik Spesialis Kulit & Estetika di Tangerang",
  },
  {
    src: "https://picsum.photos/seed/ermedika-hero-2/1600/900",
    caption: "Teknologi laser & estetika terkini",
  },
  {
    src: "https://picsum.photos/seed/ermedika-hero-3/1600/900",
    caption: "Ditangani langsung dokter Sp.DVE",
  },
  {
    src: "https://picsum.photos/seed/ermedika-hero-4/1600/900",
    caption: "Ruang treatment privat & nyaman",
  },
];

const RESULTS_SLIDES: CarouselItem[] = [
  { src: "https://picsum.photos/seed/result-acne/800/1000", caption: "Acne — 8 sesi" },
  { src: "https://picsum.photos/seed/result-pigment/800/1000", caption: "Hiperpigmentasi — 5 sesi" },
  { src: "https://picsum.photos/seed/result-aging/800/1000", caption: "Anti-Aging — HIFU" },
  { src: "https://picsum.photos/seed/result-scar/800/1000", caption: "Bopeng — Microneedling RF" },
  { src: "https://picsum.photos/seed/result-reshape/800/1000", caption: "Face Reshaping — Filler" },
];

export function Hero() {
  return (
    <section className="relative overflow-hidden pt-28 pb-24 md:pt-36 md:pb-32">
      <div className="absolute inset-0 -z-10">
        <div className="absolute top-[-10%] right-[-10%] h-[480px] w-[480px] rounded-full bg-rose-200/40 blur-3xl" />
        <div className="absolute bottom-[-20%] left-[-10%] h-[420px] w-[420px] rounded-full bg-gold-100/50 blur-3xl" />
      </div>

      <div className="mx-auto max-w-7xl px-6">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="mb-12 md:mb-16"
        >
          <AutoCarousel
            items={HERO_SHOWCASE}
            interval={5000}
            aspect="aspect-[16/10] md:aspect-[21/9]"
            rounded="rounded-[2rem] md:rounded-[2.5rem]"
            className="shadow-2xl"
          />
        </motion.div>

        <div className="grid md:grid-cols-[1.15fr_1fr] gap-10 md:gap-16 items-center">
          <div>
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="inline-flex items-center gap-2 rounded-full glass px-4 py-1.5 text-xs font-medium text-rose-600 mb-6"
            >
              <Sparkles size={14} />
              <span>Klinik Dermatologi & Estetika Terpercaya</span>
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.3 }}
              className="text-4xl md:text-6xl font-semibold leading-[1.05] tracking-tight text-charcoal-800"
            >
              Kulit sehat,<br />
              <span className="bg-gradient-to-r from-rose-500 via-rose-400 to-gold-400 bg-clip-text text-transparent">
                rasa percaya diri
              </span>{" "}
              yang utuh.
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.45 }}
              className="mt-6 max-w-lg text-lg text-charcoal-600 leading-relaxed"
            >
              Perawatan dermatologis berbasis evidence dengan teknologi terkini.
              Ditangani dokter spesialis untuk setiap masalah kulitmu.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.6 }}
              className="mt-10 flex flex-col sm:flex-row gap-4"
            >
              <a
                href="#problems"
                className="group inline-flex items-center justify-center gap-2 rounded-full bg-charcoal-800 text-cream-50 px-7 py-3.5 font-medium hover:bg-rose-600 transition-colors"
              >
                Lihat Masalah Kulit
                <ArrowRight size={18} className="transition-transform group-hover:translate-x-1" />
              </a>
              <a
                href="#booking"
                className="inline-flex items-center justify-center rounded-full border border-charcoal-700/20 text-charcoal-800 px-7 py-3.5 font-medium hover:bg-charcoal-800 hover:text-cream-50 transition-colors"
              >
                Konsultasi Sekarang
              </a>
            </motion.div>

            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.8, delay: 0.8 }}
              className="mt-12 flex items-center gap-8"
            >
              <Stat value="10+" label="Tahun Pengalaman" />
              <Stat value="15.000+" label="Pasien Puas" />
              <Stat value="20+" label="Treatment" />
            </motion.div>
          </div>

          <motion.div
            initial={{ opacity: 0, x: 30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.5 }}
            className="relative"
          >
            <div className="relative max-w-sm md:max-w-md mx-auto md:ml-auto">
              <div className="absolute -top-3 -left-3 rounded-full bg-cream-50 shadow-md px-4 py-1.5 text-xs font-medium text-rose-600 z-10">
                Hasil Treatment
              </div>
              <AutoCarousel
                items={RESULTS_SLIDES}
                interval={3500}
                aspect="aspect-[4/5]"
                rounded="rounded-[2rem]"
                className="shadow-xl"
              />
              <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 1.1 }}
                className="absolute -bottom-5 -right-3 glass rounded-2xl p-3.5 shadow-lg max-w-[180px]"
              >
                <div className="text-[11px] text-charcoal-600">Rating pasien</div>
                <div className="mt-0.5 flex items-baseline gap-1">
                  <span className="text-xl font-semibold text-charcoal-800">4.9</span>
                  <span className="text-[11px] text-muted-500">/ 5.0</span>
                </div>
                <div className="mt-0.5 flex text-rose-400 text-sm">★★★★★</div>
              </motion.div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

function Stat({ value, label }: { value: string; label: string }) {
  return (
    <div>
      <div className="text-2xl md:text-3xl font-semibold text-charcoal-800">{value}</div>
      <div className="text-xs text-muted-500 mt-1">{label}</div>
    </div>
  );
}
