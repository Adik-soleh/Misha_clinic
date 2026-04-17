"use client";

import { motion } from "framer-motion";
import { MessageCircle } from "lucide-react";
import { buildWhatsAppMessage, WHATSAPP_NUMBER } from "@/lib/utils";

export function WhatsAppWidget() {
  const href = `https://wa.me/${WHATSAPP_NUMBER}?text=${buildWhatsAppMessage({})}`;
  return (
    <motion.a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      initial={{ scale: 0, opacity: 0 }}
      animate={{ scale: 1, opacity: 1 }}
      transition={{ delay: 1.2, type: "spring" }}
      className="fixed bottom-6 right-6 z-30 inline-flex items-center gap-3 rounded-full bg-[#25D366] text-white pl-4 pr-5 py-3 shadow-xl pulse-wa hover:scale-105 transition-transform"
      aria-label="Chat via WhatsApp"
    >
      <MessageCircle size={20} />
      <span className="hidden sm:inline font-medium text-sm">Chat WhatsApp</span>
    </motion.a>
  );
}
