import type { Metadata } from "next";
import Link from "next/link";
import { ShieldCheck, Stethoscope, Scissors, Salad, MessageCircle, Sparkles, ArrowRight } from "lucide-react";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { WhatsAppWidget } from "@/components/WhatsAppWidget";

export const metadata: Metadata = {
  title: "Tentang Kami — Ermedika Clinic",
  description:
    "Klinik Spesialis Kulit dan Estetika di Tangerang. Ditangani Dokter Spesialis Dermatologi, Venereologi, dan Estetika (Sp.DVE).",
};

export default function AboutPage() {
  return (
    <main className="min-h-screen">
      <Header />

      <section className="relative pt-32 pb-16 md:pt-40 md:pb-20 overflow-hidden">
        <div className="absolute inset-0 -z-10">
          <div className="absolute top-0 right-0 h-[420px] w-[420px] rounded-full bg-rose-200/40 blur-3xl" />
          <div className="absolute bottom-0 left-0 h-[380px] w-[380px] rounded-full bg-gold-100/50 blur-3xl" />
        </div>

        <div className="mx-auto max-w-4xl px-6">
          <div className="text-xs uppercase tracking-[0.25em] text-rose-500 font-medium mb-3">
            Tentang Kami
          </div>
          <h1 className="text-4xl md:text-6xl font-semibold tracking-tight text-charcoal-800 leading-[1.05]">
            Klinik Spesialis Kulit<br />
            &amp; Estetika di{" "}
            <span className="bg-gradient-to-r from-rose-500 to-gold-400 bg-clip-text text-transparent">
              Tangerang
            </span>
            .
          </h1>
          <p className="mt-6 text-lg text-charcoal-700 leading-relaxed">
            Ermedika Clinic adalah Klinik Spesialis Kulit dan Kelamin di
            Tangerang, Banten yang fokus pada layanan Dermatologi Estetik dan
            Bedah Kulit <em>(Skin Surgery)</em>. Klinik ini ditangani langsung
            oleh Dokter Spesialis Dermatologi, Venereologi, dan Estetika
            (Sp.DVE), sehingga setiap prosedur dilakukan sesuai standar medis
            spesialis kulit dan kelamin.
          </p>
          <p className="mt-4 text-charcoal-600 leading-relaxed">
            Kami mengutamakan <b className="text-charcoal-800">keamanan,
            efektivitas</b>, dan pendekatan berbasis{" "}
            <b className="text-charcoal-800">evidence-based medicine</b> dalam
            setiap tindakan medis maupun perawatan estetika.
          </p>
        </div>
      </section>

      <section className="py-16 md:py-20 bg-cream-100">
        <div className="mx-auto max-w-5xl px-6">
          <div className="grid md:grid-cols-[1fr_2fr] gap-10 md:gap-14">
            <div className="md:sticky md:top-32 self-start">
              <div className="inline-flex h-12 w-12 items-center justify-center rounded-2xl bg-gradient-to-br from-rose-200 to-gold-200 mb-4">
                <Stethoscope size={22} className="text-charcoal-800" />
              </div>
              <h2 className="text-2xl md:text-3xl font-semibold tracking-tight text-charcoal-800">
                Layanan Dermatologi<br />Estetik & Medis
              </h2>
            </div>
            <div>
              <p className="text-charcoal-700 leading-relaxed mb-6">
                Sebagai klinik estetika terpercaya di Tangerang, Ermedika Clinic
                melayani berbagai permasalahan kulit:
              </p>
              <ul className="space-y-3">
                {[
                  "Jerawat dan bekas jerawat",
                  "Flek hitam dan hiperpigmentasi",
                  "Penuaan dini dan kerutan",
                  "Kulit kusam dan tidak merata",
                  "Masalah kulit sensitif",
                  "Tindakan bedah kulit medis dan estetik",
                ].map((x) => (
                  <li
                    key={x}
                    className="flex items-start gap-3 rounded-2xl bg-white/60 border border-cream-200 px-4 py-3 text-charcoal-800"
                  >
                    <Sparkles size={16} className="text-rose-500 mt-0.5 shrink-0" />
                    <span className="text-sm">{x}</span>
                  </li>
                ))}
              </ul>
              <p className="mt-6 text-sm text-muted-500">
                Setiap tindakan dilakukan berdasarkan diagnosis dokter spesialis
                untuk memastikan hasil yang optimal dan aman.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="py-16 md:py-24">
        <div className="mx-auto max-w-5xl px-6 grid md:grid-cols-2 gap-5">
          <PillarCard
            icon={<Scissors size={22} />}
            title="Bedah Kulit oleh Dokter Spesialis"
            body={
              <>
                Ermedika Clinic menyediakan layanan bedah kulit di Tangerang
                untuk indikasi medis maupun estetik. Prosedur dilakukan dokter
                spesialis dengan standar sterilisasi dan protokol medis ketat —
                meliputi pengangkatan lesi kulit, minor surgery, dan prosedur
                dermatologi lainnya.
              </>
            }
          />
          <PillarCard
            icon={<Salad size={22} />}
            title="Dokter Spesialis Gizi Klinik"
            body={
              <>
                Untuk mendukung kesehatan menyeluruh, kami memiliki Dokter
                Spesialis Gizi Klinik: program penurunan &amp; peningkatan
                berat badan, serta konsultasi nutrisi medis berbasis kondisi
                kesehatan pasien — hasil estetik yang{" "}
                <b className="text-charcoal-800">sehat dan berkelanjutan</b>.
              </>
            }
          />
          <PillarCard
            icon={<MessageCircle size={22} />}
            title="Appointment & Privasi Pasien"
            body={
              <>
                Sistem appointment melalui WhatsApp untuk mengurangi waktu
                tunggu. Ruang treatment khusus dengan privasi terjaga
                tersedia bagi pasien yang membutuhkan kenyamanan lebih.
              </>
            }
          />
          <PillarCard
            icon={<ShieldCheck size={22} />}
            title="Komitmen Kami"
            body={
              <>
                Kami berkomitmen memberikan pelayanan{" "}
                <b className="text-charcoal-800">profesional, aman</b>, dan
                sesuai standar medis spesialis dermatologi — membantumu
                memiliki kulit yang sehat, terawat, dan percaya diri.
              </>
            }
          />
        </div>
      </section>

      <section className="pb-24">
        <div className="mx-auto max-w-5xl px-6">
          <div className="relative overflow-hidden rounded-[2.5rem] bg-gradient-to-br from-rose-500 via-rose-400 to-gold-400 p-10 md:p-14 text-cream-50">
            <div className="absolute -top-20 -right-20 h-64 w-64 rounded-full bg-white/10 blur-2xl" />
            <div className="relative max-w-2xl">
              <h2 className="text-3xl md:text-4xl font-semibold tracking-tight leading-tight">
                Konsultasi langsung dengan dokter spesialis kami.
              </h2>
              <p className="mt-4 text-cream-50/90 leading-relaxed">
                Mulai perjalanan kulit sehatmu hari ini. Kami siap mendampingi.
              </p>
              <div className="mt-8 flex flex-col sm:flex-row gap-3">
                <Link
                  href="/#booking"
                  className="group inline-flex items-center justify-center gap-2 rounded-full bg-charcoal-800 text-cream-50 px-6 py-3.5 font-medium hover:bg-charcoal-700 transition-colors"
                >
                  Konsultasi Sekarang
                  <ArrowRight size={16} className="transition-transform group-hover:translate-x-1" />
                </Link>
                <Link
                  href="/treatments"
                  className="inline-flex items-center justify-center rounded-full bg-white/20 backdrop-blur border border-white/30 text-cream-50 px-6 py-3.5 font-medium hover:bg-white/30 transition-colors"
                >
                  Lihat Semua Treatment
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      <Footer />
      <WhatsAppWidget />
    </main>
  );
}

function PillarCard({
  icon,
  title,
  body,
}: {
  icon: React.ReactNode;
  title: string;
  body: React.ReactNode;
}) {
  return (
    <div className="rounded-3xl glass p-7 md:p-8 hover:shadow-lg transition-shadow">
      <div className="inline-flex h-12 w-12 items-center justify-center rounded-2xl bg-gradient-to-br from-rose-200 to-gold-200 text-charcoal-800 mb-4">
        {icon}
      </div>
      <h3 className="text-lg font-semibold text-charcoal-800 mb-2">{title}</h3>
      <p className="text-sm text-charcoal-700 leading-relaxed">{body}</p>
    </div>
  );
}
