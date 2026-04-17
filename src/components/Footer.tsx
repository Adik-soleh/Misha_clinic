import { MapPin, Phone, Mail, Camera } from "lucide-react";

export function Footer() {
  return (
    <footer className="bg-charcoal-800 text-cream-100 pt-20 pb-10">
      <div className="mx-auto max-w-7xl px-6">
        <div className="grid md:grid-cols-4 gap-10">
          <div className="md:col-span-2">
            <div className="flex items-center gap-2 mb-4">
              <span className="inline-flex h-9 w-9 items-center justify-center rounded-full bg-gradient-to-br from-rose-300 to-gold-400 text-charcoal-800 font-bold">
                E
              </span>
              <span className="font-semibold text-lg text-cream-50">
                Ermedika<span className="text-rose-400">.</span>
              </span>
            </div>
            <p className="text-sm text-cream-200/80 leading-relaxed max-w-md">
              Klinik dermatologi & estetika modern. Kami berdedikasi membantumu
              memiliki kulit sehat dan percaya diri yang utuh.
            </p>
            <div className="mt-6 flex gap-3">
              <a
                href="#"
                aria-label="Instagram"
                className="h-10 w-10 rounded-full border border-cream-100/15 flex items-center justify-center hover:bg-rose-500 hover:border-rose-500 transition-colors"
              >
                <Camera size={16} />
              </a>
            </div>
          </div>

          <div>
            <div className="text-xs uppercase tracking-widest text-rose-300 font-medium mb-4">
              Kontak
            </div>
            <ul className="space-y-3 text-sm text-cream-200/80">
              <li className="flex items-start gap-3">
                <MapPin size={16} className="mt-0.5 text-rose-300 shrink-0" />
                <span>Ruko Melati Mas Square, Blok A1, Jl. Bougenville Raya No.7, RT.1/RW.1, Lengkong Karya, Kec. Serpong Utara, Kota Tangerang Selatan, Banten 15310 </span>
              </li>
              <li className="flex items-center gap-3">
                <Phone size={16} className="text-rose-300 shrink-0" />
                <span>+62 895-3601-03563</span>
              </li>
              <li className="flex items-center gap-3">
                <Mail size={16} className="text-rose-300 shrink-0" />
                <span>halo@ermedikaclinic.co.id</span>
              </li>
            </ul>
          </div>

          <div>
            <div className="text-xs uppercase tracking-widest text-rose-300 font-medium mb-4">
              Jam Buka
            </div>
            <ul className="space-y-2 text-sm text-cream-200/80">
              <li className="flex justify-between">
                <span>Sen — Jum</span>
                <span>11:00 – 18:00</span>
              </li>
              <li className="flex justify-between">
                <span>Sabtu - Minggu</span>
                <span>09:00 – 15:00</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-14 pt-8 border-t border-cream-100/10 flex flex-col md:flex-row items-center justify-between gap-3 text-xs text-cream-200/60">
          <div>© {new Date().getFullYear()} Ermedika Clinic. All rights reserved.</div>
          <div className="flex gap-6">
            <a href="#" className="hover:text-rose-300">Privacy</a>
            <a href="#" className="hover:text-rose-300">Terms</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
