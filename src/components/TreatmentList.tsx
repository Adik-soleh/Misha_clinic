"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { Clock, Check, ArrowRight } from "lucide-react";
import type { Treatment } from "@/types";
import { TreatmentBookingForm } from "./TreatmentBookingForm";

export function TreatmentList({ treatments }: { treatments: Treatment[] }) {
  const [booking, setBooking] = useState<string | null>(null);

  return (
    <>
      <div className="space-y-5">
        {treatments.map((t, i) => (
          <motion.div
            key={t.id}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-50px" }}
            transition={{ duration: 0.5, delay: i * 0.08 }}
            className="group rounded-3xl glass p-6 md:p-8 hover:shadow-xl transition-shadow"
          >
            <div className="flex flex-col md:flex-row md:items-start md:justify-between gap-4 mb-4">
              <div>
                <h3 className="text-xl font-semibold text-charcoal-800 group-hover:text-rose-600 transition-colors">
                  {t.name}
                </h3>
                <div className="mt-1.5 flex items-center gap-3 text-sm text-muted-500">
                  <span className="flex items-center gap-1">
                    <Clock size={14} /> {t.duration}
                  </span>
                  <span className="h-1 w-1 rounded-full bg-muted-400" />
                  <span className="font-semibold text-rose-600">
                    {t.priceDisplay}
                  </span>
                </div>
              </div>
            </div>

            <p className="text-sm md:text-base text-charcoal-700 leading-relaxed">
              {t.description}
            </p>

            <div className="mt-5 flex flex-wrap gap-2">
              {t.benefits.map((b) => (
                <span
                  key={b}
                  className="inline-flex items-center gap-1 rounded-full bg-cream-100 px-3 py-1 text-xs text-charcoal-700"
                >
                  <Check size={12} className="text-rose-500" /> {b}
                </span>
              ))}
            </div>

            <div className="mt-6">
              <button
                onClick={() => setBooking(t.name)}
                className="group/btn inline-flex items-center justify-center gap-2 rounded-full bg-charcoal-800 text-cream-50 px-6 py-3 font-medium hover:bg-rose-600 transition-colors"
              >
                Book Treatment Ini
                <ArrowRight size={16} className="transition-transform group-hover/btn:translate-x-1" />
              </button>
            </div>
          </motion.div>
        ))}
      </div>

      <TreatmentBookingForm
        treatmentName={booking}
        onClose={() => setBooking(null)}
      />
    </>
  );
}
