import type { Metadata } from "next";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { WhatsAppWidget } from "@/components/WhatsAppWidget";
import { TreatmentsExplorer } from "@/components/TreatmentsExplorer";
import { skinProblems } from "@/lib/data";

export const metadata: Metadata = {
  title: "Treatment — Ermedika Clinic",
  description:
    "Semua treatment dermatologi & estetika di Ermedika Clinic. Filter berdasarkan kategori untuk menemukan treatment yang tepat.",
};

export default function TreatmentsPage() {
  const categories = [
    { id: "all", title: "Semua", titleEn: "All" },
    ...skinProblems.map((p) => ({
      id: p.id,
      title: p.titleId,
      titleEn: p.title,
    })),
  ];

  const items = skinProblems.flatMap((p) =>
    p.treatments.map((t) => ({
      ...t,
      categoryId: p.id,
      categoryTitle: p.titleId,
      categoryTitleEn: p.title,
    }))
  );

  return (
    <main className="min-h-screen">
      <Header />

      <section className="relative pt-32 pb-12 md:pt-40 md:pb-16 overflow-hidden">
        <div className="absolute inset-0 -z-10">
          <div className="absolute top-0 right-[-10%] h-[380px] w-[380px] rounded-full bg-rose-200/40 blur-3xl" />
          <div className="absolute bottom-0 left-[-10%] h-[340px] w-[340px] rounded-full bg-gold-100/50 blur-3xl" />
        </div>

        <div className="mx-auto max-w-6xl px-6">
          <div className="text-xs uppercase tracking-[0.25em] text-rose-500 font-medium mb-3">
            Treatment
          </div>
          <h1 className="text-4xl md:text-6xl font-semibold tracking-tight text-charcoal-800 leading-[1.05]">
            Semua treatment,<br />
            <span className="bg-gradient-to-r from-rose-500 to-gold-400 bg-clip-text text-transparent">
              satu tempat.
            </span>
          </h1>
          <p className="mt-6 text-lg text-charcoal-600 leading-relaxed max-w-2xl">
            Jelajahi semua treatment dermatologi dan estetika kami. Gunakan
            filter untuk menemukan solusi sesuai kebutuhan kulitmu.
          </p>
        </div>
      </section>

      <TreatmentsExplorer categories={categories} items={items} />

      <Footer />
      <WhatsAppWidget />
    </main>
  );
}
