import { Header } from "@/components/Header";
import { Hero } from "@/components/Hero";
import { SkinProblemsGrid } from "@/components/SkinProblemsGrid";
import { DoctorRoster } from "@/components/DoctorRoster";
import { WhyUs } from "@/components/WhyUs";
import { Testimonials } from "@/components/Testimonials";
import { Articles } from "@/components/Articles";
import { BookingCTA } from "@/components/BookingCTA";
import { Footer } from "@/components/Footer";
import { WhatsAppWidget } from "@/components/WhatsAppWidget";
import { Wave } from "@/components/Wave";

export default function Home() {
  return (
    <main className="min-h-screen">
      <Header />
      <Hero />

      <Wave fill="#faf5ee" />
      <div className="bg-cream-100">
        <SkinProblemsGrid />
      </div>
      <Wave fill="#faf5ee" flip />

      <WhyUs />

      <Wave fill="#faf5ee" />
      <DoctorRoster />
      <Wave fill="#2c1f1a" />

      <Testimonials />
      <Wave fill="#2c1f1a" flip />

      <Articles />
      <BookingCTA />

      <Wave fill="#2c1f1a" />
      <Footer />
      <WhatsAppWidget />
    </main>
  );
}
