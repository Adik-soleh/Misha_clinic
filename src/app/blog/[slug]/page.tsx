import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Link from "next/link";
import { ArrowLeft, Clock, Calendar, ArrowRight } from "lucide-react";
import { articles } from "@/lib/data";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { WhatsAppWidget } from "@/components/WhatsAppWidget";

export function generateStaticParams() {
  return articles.map((a) => ({ slug: a.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const article = articles.find((a) => a.slug === slug);
  if (!article) return {};
  return {
    title: `${article.title} — Ermedika Clinic`,
    description: article.excerpt,
  };
}

export default async function ArticlePage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const article = articles.find((a) => a.slug === slug);
  if (!article) notFound();

  const blocks = article.content.trim().split(/\n\n+/);
  const related = articles.filter((a) => a.id !== article.id).slice(0, 2);

  return (
    <main className="min-h-screen">
      <Header />

      <article className="relative pt-32 pb-16 md:pt-40 overflow-hidden">
        <div className="absolute inset-0 -z-10">
          <div className="absolute top-0 right-[-10%] h-[380px] w-[380px] rounded-full bg-rose-200/40 blur-3xl" />
          <div className="absolute bottom-0 left-[-10%] h-[340px] w-[340px] rounded-full bg-gold-100/50 blur-3xl" />
        </div>

        <div className="mx-auto max-w-3xl px-6">
          <Link
            href="/#articles"
            className="inline-flex items-center gap-1.5 text-sm text-charcoal-600 hover:text-rose-600 transition-colors mb-8"
          >
            <ArrowLeft size={14} /> Semua artikel
          </Link>

          <div className="inline-flex items-center gap-2 rounded-full bg-rose-100 text-rose-700 px-3 py-1 text-xs font-medium mb-5">
            {article.category}
          </div>

          <h1 className="text-3xl md:text-5xl font-semibold tracking-tight text-charcoal-800 leading-[1.15]">
            {article.title}
          </h1>

          <div className="mt-6 flex flex-wrap items-center gap-x-5 gap-y-2 text-sm text-muted-500">
            <span className="font-medium text-charcoal-800">{article.author}</span>
            <span className="flex items-center gap-1">
              <Calendar size={14} />
              {new Date(article.publishedAt).toLocaleDateString("id-ID", {
                day: "numeric",
                month: "long",
                year: "numeric",
              })}
            </span>
            <span className="flex items-center gap-1">
              <Clock size={14} />
              {article.readTime} menit baca
            </span>
          </div>

          <div className="mt-10 aspect-[16/9] rounded-3xl overflow-hidden glass relative">
            <div className="absolute inset-0 bg-gradient-to-br from-rose-200 via-cream-100 to-gold-200 flex items-center justify-center text-8xl text-charcoal-700/10 font-semibold">
              ✦
            </div>
          </div>
        </div>

        <div className="mx-auto max-w-3xl px-6 mt-12">
          <div className="prose-article">
            {blocks.map((block, i) => {
              if (block.startsWith("## ")) {
                return (
                  <h2
                    key={i}
                    className="mt-10 mb-4 text-2xl md:text-3xl font-semibold tracking-tight text-charcoal-800"
                  >
                    {block.replace(/^##\s+/, "")}
                  </h2>
                );
              }
              return (
                <p
                  key={i}
                  className="mt-5 text-[17px] leading-[1.75] text-charcoal-700"
                >
                  {block}
                </p>
              );
            })}
          </div>

          {article.tags.length > 0 && (
            <div className="mt-12 pt-8 border-t border-cream-200">
              <div className="text-xs uppercase tracking-widest text-muted-500 mb-3">
                Tags
              </div>
              <div className="flex flex-wrap gap-2">
                {article.tags.map((t) => (
                  <span
                    key={t}
                    className="inline-flex rounded-full bg-cream-100 px-3 py-1 text-xs text-charcoal-700"
                  >
                    #{t}
                  </span>
                ))}
              </div>
            </div>
          )}
        </div>
      </article>

      <section className="py-16 md:py-20 bg-cream-100">
        <div className="mx-auto max-w-5xl px-6">
          <div className="relative overflow-hidden rounded-[2.5rem] bg-gradient-to-br from-rose-500 via-rose-400 to-gold-400 p-10 md:p-12 text-cream-50">
            <div className="relative max-w-2xl">
              <h2 className="text-2xl md:text-3xl font-semibold tracking-tight leading-tight">
                Ada pertanyaan seputar kondisi kulitmu?
              </h2>
              <p className="mt-3 text-cream-50/90">
                Konsultasi langsung dengan dokter spesialis kami via WhatsApp.
              </p>
              <Link
                href="/#booking"
                className="mt-6 inline-flex items-center gap-2 rounded-full bg-charcoal-800 text-cream-50 px-6 py-3 font-medium hover:bg-charcoal-700 transition-colors"
              >
                Konsultasi Sekarang
                <ArrowRight size={16} />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {related.length > 0 && (
        <section className="py-16 md:py-24">
          <div className="mx-auto max-w-5xl px-6">
            <h2 className="text-2xl md:text-3xl font-semibold tracking-tight text-charcoal-800 mb-8">
              Artikel lainnya
            </h2>
            <div className="grid md:grid-cols-2 gap-6">
              {related.map((a) => (
                <Link
                  key={a.id}
                  href={`/blog/${a.slug}`}
                  className="group rounded-3xl glass overflow-hidden hover:shadow-xl transition-shadow"
                >
                  <div className="aspect-[16/10] bg-gradient-to-br from-rose-200 via-cream-100 to-gold-200 relative">
                    <div className="absolute top-4 left-4 rounded-full bg-cream-50/90 px-3 py-1 text-xs font-medium text-charcoal-800">
                      {a.category}
                    </div>
                  </div>
                  <div className="p-6">
                    <h3 className="font-semibold text-lg text-charcoal-800 leading-snug group-hover:text-rose-600 transition-colors">
                      {a.title}
                    </h3>
                    <p className="mt-2 text-sm text-charcoal-600 line-clamp-2">
                      {a.excerpt}
                    </p>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </section>
      )}

      <Footer />
      <WhatsAppWidget />
    </main>
  );
}
