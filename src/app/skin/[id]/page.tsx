import { notFound } from "next/navigation";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { skinProblems } from "@/lib/data";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { WhatsAppWidget } from "@/components/WhatsAppWidget";
import { BeforeAfterSlider } from "@/components/BeforeAfterSlider";
import { TreatmentList } from "@/components/TreatmentList";

export function generateStaticParams() {
  return skinProblems.map((p) => ({ id: p.id }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const problem = skinProblems.find((p) => p.id === id);
  if (!problem) return {};
  return {
    title: `${problem.titleId} (${problem.title}) — Ermedika Clinic`,
    description: problem.description,
  };
}

export default async function SkinProblemPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const problem = skinProblems.find((p) => p.id === id);
  if (!problem) notFound();

  return (
    <main className="min-h-screen">
      <Header />

      <section className="relative pt-32 pb-16 md:pt-40 md:pb-20 overflow-hidden">
        <div className="absolute inset-0 -z-10">
          <div className="absolute top-0 right-0 h-[380px] w-[380px] rounded-full bg-rose-200/40 blur-3xl" />
          <div className="absolute bottom-0 left-0 h-[340px] w-[340px] rounded-full bg-gold-100/50 blur-3xl" />
        </div>

        <div className="mx-auto max-w-5xl px-6">
          <Link
            href="/#problems"
            className="inline-flex items-center gap-1.5 text-sm text-charcoal-600 hover:text-rose-600 transition-colors mb-8"
          >
            <ArrowLeft size={14} /> Semua masalah kulit
          </Link>

          <div className="text-5xl md:text-6xl text-rose-400 mb-5">{problem.icon}</div>
          <div className="text-xs uppercase tracking-[0.25em] text-rose-500 font-medium mb-3">
            {problem.title}
          </div>
          <h1 className="text-4xl md:text-6xl font-semibold tracking-tight text-charcoal-800 leading-[1.05]">
            {problem.titleId}
          </h1>
          <p className="mt-6 text-lg text-charcoal-600 leading-relaxed max-w-2xl">
            {problem.longDescription}
          </p>
        </div>
      </section>

      <section className="py-12 md:py-16">
        <div className="mx-auto max-w-5xl px-6">
          <BeforeAfterSlider cases={problem.beforeAfter} />
        </div>
      </section>

      <section className="py-16 md:py-24 bg-cream-100">
        <div className="mx-auto max-w-5xl px-6">
          <div className="mb-10 md:mb-12">
            <div className="text-xs uppercase tracking-[0.2em] text-rose-500 font-medium mb-3">
              Rekomendasi Treatment
            </div>
            <h2 className="text-3xl md:text-4xl font-semibold tracking-tight text-charcoal-800">
              Treatment yang kami rekomendasikan.
            </h2>
            <p className="mt-3 text-charcoal-600 max-w-xl">
              Pilih treatment lalu lanjutkan ke booking untuk memilih dokter dan jadwal.
            </p>
          </div>

          <TreatmentList treatments={problem.treatments} />
        </div>
      </section>

      <Footer />
      <WhatsAppWidget />
    </main>
  );
}
