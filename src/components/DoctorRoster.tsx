"use client";

import { Suspense, useEffect, useState } from "react";
import { useSearchParams } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import { Calendar, ArrowRight, Sparkles } from "lucide-react";
import { doctors } from "@/lib/data";
import { cn } from "@/lib/utils";
import { BookingForm } from "./BookingForm";

export function DoctorRoster() {
  return (
    <Suspense fallback={null}>
      <DoctorRosterInner />
    </Suspense>
  );
}

function DoctorRosterInner() {
  const searchParams = useSearchParams();
  const preselectedTreatment = searchParams.get("t") ?? undefined;

  const [activeId, setActiveId] = useState(doctors[0].id);
  const [selected, setSelected] = useState<{
    doctorName: string;
    schedule: string;
    treatmentName?: string;
  } | null>(null);

  useEffect(() => {
    if (preselectedTreatment) {
      const el = document.getElementById("doctors");
      el?.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  }, [preselectedTreatment]);

  const active = doctors.find((d) => d.id === activeId)!;

  return (
    <section id="doctors" className="relative py-24 md:py-32 bg-cream-100">
      <div className="mx-auto max-w-7xl px-6">
        <div className="max-w-2xl mb-14">
          <div className="text-xs uppercase tracking-[0.2em] text-rose-500 font-medium mb-3">
            Jadwal Dokter
          </div>
          <h2 className="text-3xl md:text-5xl font-semibold tracking-tight text-charcoal-800">
            Pilih dokter & waktu yang pas.
          </h2>
          <p className="mt-4 text-charcoal-600 leading-relaxed">
            Semua dokter kami bersertifikat dan berpengalaman menangani beragam kondisi kulit.
          </p>
          {preselectedTreatment && (
            <div className="mt-5 inline-flex items-center gap-2 rounded-full bg-rose-100 text-rose-700 px-4 py-2 text-sm">
              <Sparkles size={14} />
              <span>
                Treatment dipilih: <b>{preselectedTreatment}</b>
              </span>
            </div>
          )}
        </div>

        <div className="grid lg:grid-cols-[300px_1fr] gap-8">
          <div className="flex lg:flex-col gap-3 overflow-x-auto lg:overflow-visible pb-2 lg:pb-0">
            {doctors.map((d) => (
              <button
                key={d.id}
                onClick={() => setActiveId(d.id)}
                className={cn(
                  "shrink-0 text-left rounded-2xl p-5 transition-all border",
                  activeId === d.id
                    ? "bg-charcoal-800 text-cream-50 border-charcoal-800 shadow-lg"
                    : "bg-white/60 border-cream-200 hover:border-rose-300 text-charcoal-800"
                )}
              >
                <div className="flex items-center gap-3">
                  <div
                    className={cn(
                      "h-11 w-11 rounded-full flex items-center justify-center font-semibold",
                      activeId === d.id
                        ? "bg-rose-400 text-cream-50"
                        : "bg-gradient-to-br from-rose-200 to-gold-200 text-charcoal-800"
                    )}
                  >
                    {d.name.split(" ")[1]?.[0] ?? "D"}
                  </div>
                  <div>
                    <div className="font-medium text-sm">{d.name}</div>
                    <div
                      className={cn(
                        "text-xs mt-0.5",
                        activeId === d.id ? "text-cream-200" : "text-muted-500"
                      )}
                    >
                      {d.title}
                    </div>
                  </div>
                </div>
              </button>
            ))}
          </div>

          <AnimatePresence mode="wait">
            <motion.div
              key={active.id}
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -12 }}
              transition={{ duration: 0.35 }}
              className="rounded-3xl bg-white/70 glass p-7 md:p-10"
            >
              <div className="flex flex-col md:flex-row md:items-start md:justify-between gap-4 mb-6">
                <div>
                  <h3 className="text-2xl md:text-3xl font-semibold text-charcoal-800">
                    {active.name}
                  </h3>
                  <div className="text-sm text-rose-600 font-medium mt-1">
                    {active.specialization}
                  </div>
                </div>
              </div>

              <p className="text-charcoal-600 leading-relaxed mb-8">{active.bio}</p>

              <div className="text-xs uppercase tracking-[0.2em] text-muted-500 font-medium mb-4 flex items-center gap-2">
                <Calendar size={14} /> Jadwal Mingguan
              </div>

              <div className="space-y-4">
                {active.schedule.map((day) => (
                  <div key={day.day} className="border-b border-cream-200 pb-4 last:border-0">
                    <div className="text-sm font-medium text-charcoal-800 mb-2">
                      {day.dayId}
                      <span className="text-muted-500 font-normal ml-2 text-xs">
                        ({day.day})
                      </span>
                    </div>
                    <div className="flex flex-wrap gap-2">
                      {day.slots.map((s) => (
                        <button
                          key={s}
                          onClick={() =>
                            setSelected({
                              doctorName: active.name,
                              schedule: `${day.dayId}, ${s}`,
                              treatmentName: preselectedTreatment,
                            })
                          }
                          className="rounded-full border border-cream-300 px-4 py-1.5 text-sm text-charcoal-700 hover:bg-rose-500 hover:text-cream-50 hover:border-rose-500 transition-colors"
                        >
                          {s}
                        </button>
                      ))}
                    </div>
                  </div>
                ))}
              </div>

              <div className="mt-8 pt-6 border-t border-cream-200 text-xs text-muted-500 flex items-center gap-2">
                <ArrowRight size={12} /> Klik slot waktu untuk mengisi form booking.
              </div>
            </motion.div>
          </AnimatePresence>
        </div>
      </div>

      <BookingForm
        selection={selected}
        onClose={() => setSelected(null)}
      />
    </section>
  );
}
