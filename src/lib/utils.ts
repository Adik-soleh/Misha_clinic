import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export function formatPrice(price: number): string {
  return new Intl.NumberFormat("id-ID", {
    style: "currency",
    currency: "IDR",
    minimumFractionDigits: 0,
  }).format(price);
}

export function buildWhatsAppMessage(data: {
  doctorName?: string;
  schedule?: string;
  treatmentName?: string;
  patientName?: string;
  complaint?: string;
}): string {
  const lines = [
    "Halo Ermedika Clinic! 👋",
    "Saya ingin membuat janji konsultasi.",
    "",
  ];
  if (data.patientName) lines.push(`Nama: ${data.patientName}`);
  if (data.complaint) lines.push(`Keluhan: ${data.complaint}`);
  if (data.treatmentName) lines.push(`Treatment: ${data.treatmentName}`);
  if (data.doctorName) lines.push(`Dokter: ${data.doctorName}`);
  if (data.schedule) lines.push(`Jadwal: ${data.schedule}`);
  lines.push("", "Mohon konfirmasinya. Terima kasih! 🙏");
  return encodeURIComponent(lines.join("\n"));
}

export const WHATSAPP_NUMBER = "62895360103563";

export function openWhatsApp(message: string) {
  window.open(`https://wa.me/${WHATSAPP_NUMBER}?text=${message}`, "_blank");
}
