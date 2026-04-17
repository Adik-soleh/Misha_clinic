"use client";

import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { X, Send } from "lucide-react";
import { buildWhatsAppMessage, openWhatsApp } from "@/lib/utils";

type Selection = {
  doctorName: string;
  schedule: string;
  treatmentName?: string;
};

export function BookingForm({
  selection,
  onClose,
}: {
  selection: Selection | null;
  onClose: () => void;
}) {
  const [name, setName] = useState("");
  const [complaint, setComplaint] = useState("");

  useEffect(() => {
    if (!selection) {
      setName("");
      setComplaint("");
    }
  }, [selection]);

  if (!selection) return null;

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    const msg = buildWhatsAppMessage({
      patientName: name || undefined,
      complaint: complaint || undefined,
      treatmentName: selection.treatmentName,
      doctorName: selection.doctorName,
      schedule: selection.schedule,
    });
    openWhatsApp(msg);
    onClose();
  };

  return (
    <AnimatePresence>
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        className="fixed inset-0 z-[70] flex items-center justify-center p-4"
      >
        <div
          onClick={onClose}
          className="absolute inset-0 bg-charcoal-800/50 backdrop-blur-sm"
        />
        <motion.form
          onSubmit={submit}
          initial={{ opacity: 0, y: 30, scale: 0.96 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: 30, scale: 0.96 }}
          className="relative w-full max-w-md rounded-3xl bg-cream-50 shadow-2xl p-7 md:p-8"
        >
          <button
            type="button"
            onClick={onClose}
            className="absolute top-4 right-4 h-9 w-9 rounded-full bg-cream-100 hover:bg-rose-100 flex items-center justify-center"
            aria-label="Close"
          >
            <X size={18} />
          </button>

          <div className="text-xs uppercase tracking-widest text-rose-500 mb-2">
            Data Booking
          </div>
          <h3 className="text-xl font-semibold text-charcoal-800">
            Konfirmasi Konsultasi
          </h3>

          <div className="mt-4 rounded-2xl bg-cream-100 p-4 text-sm">
            {selection.treatmentName && (
              <div className="flex justify-between">
                <span className="text-muted-500">Treatment</span>
                <span className="font-medium text-charcoal-800 text-right ml-4">
                  {selection.treatmentName}
                </span>
              </div>
            )}
            <div className={`flex justify-between ${selection.treatmentName ? "mt-2" : ""}`}>
              <span className="text-muted-500">Dokter</span>
              <span className="font-medium text-charcoal-800">
                {selection.doctorName}
              </span>
            </div>
            <div className="flex justify-between mt-2">
              <span className="text-muted-500">Jadwal</span>
              <span className="font-medium text-charcoal-800">
                {selection.schedule}
              </span>
            </div>
          </div>

          <div className="mt-5 space-y-4">
            <Field
              label="Nama Lengkap"
              value={name}
              onChange={setName}
              placeholder="Nama kamu"
              required
            />
            <Field
              label="Keluhan Utama (opsional)"
              value={complaint}
              onChange={setComplaint}
              placeholder="Contoh: jerawat di pipi, kulit kusam..."
              textarea
            />
          </div>

          <button
            type="submit"
            className="mt-6 w-full inline-flex items-center justify-center gap-2 rounded-full bg-charcoal-800 text-cream-50 px-6 py-3.5 font-medium hover:bg-rose-600 transition-colors"
          >
            <Send size={16} />
            Kirim via WhatsApp
          </button>

          <p className="mt-4 text-xs text-muted-500 text-center">
            Kamu akan diarahkan ke WhatsApp dengan pesan otomatis.
          </p>
        </motion.form>
      </motion.div>
    </AnimatePresence>
  );
}

function Field({
  label,
  value,
  onChange,
  placeholder,
  textarea,
  required,
}: {
  label: string;
  value: string;
  onChange: (v: string) => void;
  placeholder?: string;
  textarea?: boolean;
  required?: boolean;
}) {
  const base =
    "w-full rounded-xl border border-cream-200 bg-white/70 px-4 py-3 text-sm text-charcoal-800 placeholder:text-muted-400 focus:outline-none focus:border-rose-400 focus:ring-2 focus:ring-rose-200 transition";
  return (
    <label className="block">
      <span className="text-xs font-medium text-charcoal-700 mb-1.5 block">
        {label}
      </span>
      {textarea ? (
        <textarea
          value={value}
          onChange={(e) => onChange(e.target.value)}
          placeholder={placeholder}
          rows={3}
          className={base}
        />
      ) : (
        <input
          type="text"
          value={value}
          onChange={(e) => onChange(e.target.value)}
          placeholder={placeholder}
          required={required}
          className={base}
        />
      )}
    </label>
  );
}
