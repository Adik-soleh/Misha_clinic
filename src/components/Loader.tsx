"use client";

import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

export function Loader() {
  const [visible, setVisible] = useState<boolean | null>(null);

  useEffect(() => {
    const seen = sessionStorage.getItem("mc_loaded");
    if (seen) {
      setVisible(false);
      return;
    }
    setVisible(true);
    document.body.style.overflow = "hidden";
    const t = setTimeout(() => {
      sessionStorage.setItem("mc_loaded", "1");
      setVisible(false);
      document.body.style.overflow = "";
    }, 2200);
    return () => {
      clearTimeout(t);
      document.body.style.overflow = "";
    };
  }, []);

  if (visible === null) return null;

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          key="loader"
          initial={{ opacity: 1 }}
          exit={{ opacity: 0, transition: { duration: 0.7, ease: "easeInOut" } }}
          className="fixed inset-0 z-[9999] flex items-center justify-center overflow-hidden"
          style={{
            background:
              "radial-gradient(circle at 50% 40%, #fdf4f0 0%, #faf5ee 45%, #f4e9d8 100%)",
          }}
        >
          <motion.div
            className="absolute inset-0 pointer-events-none"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.8 }}
          >
            {Array.from({ length: 14 }).map((_, i) => (
              <motion.span
                key={i}
                className="absolute rounded-full"
                style={{
                  left: `${(i * 73) % 100}%`,
                  top: `${(i * 41) % 100}%`,
                  width: 6 + (i % 4) * 3,
                  height: 6 + (i % 4) * 3,
                  background:
                    i % 2 === 0
                      ? "rgba(201,165,90,0.35)"
                      : "rgba(201,136,109,0.35)",
                  filter: "blur(1px)",
                }}
                animate={{
                  y: [0, -20, 0],
                  opacity: [0.3, 0.8, 0.3],
                }}
                transition={{
                  duration: 3 + (i % 3),
                  repeat: Infinity,
                  delay: i * 0.15,
                  ease: "easeInOut",
                }}
              />
            ))}
          </motion.div>

          <div className="relative flex flex-col items-center gap-8">
            <motion.div
              className="relative"
              initial={{ scale: 0.6, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
            >
              <motion.div
                className="absolute inset-0 rounded-full"
                style={{
                  background:
                    "conic-gradient(from 0deg, #c9a55a, #c9886d, #dfa590, #c9a55a)",
                  filter: "blur(14px)",
                  opacity: 0.55,
                }}
                animate={{ rotate: 360 }}
                transition={{ duration: 4, repeat: Infinity, ease: "linear" }}
              />
              <motion.svg
                width="88"
                height="88"
                viewBox="0 0 88 88"
                className="relative"
              >
                <motion.circle
                  cx="44"
                  cy="44"
                  r="36"
                  fill="none"
                  stroke="#c9a55a"
                  strokeWidth="2"
                  strokeLinecap="round"
                  initial={{ pathLength: 0, rotate: -90 }}
                  animate={{ pathLength: 1, rotate: 270 }}
                  transition={{
                    duration: 1.8,
                    ease: "easeInOut",
                    repeat: Infinity,
                  }}
                  style={{ transformOrigin: "44px 44px" }}
                />
                <motion.path
                  d="M28 52 L38 40 L44 48 L52 36 L60 52"
                  fill="none"
                  stroke="#9a5a47"
                  strokeWidth="2.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  initial={{ pathLength: 0, opacity: 0 }}
                  animate={{ pathLength: 1, opacity: 1 }}
                  transition={{ duration: 1.2, delay: 0.4, ease: "easeOut" }}
                />
              </motion.svg>
            </motion.div>

            <div className="flex flex-col items-center gap-2">
              <motion.h1
                className="text-3xl md:text-4xl font-semibold tracking-wide"
                style={{ color: "#3d2c26" }}
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.7, delay: 0.5 }}
              >
                Misha
                <span style={{ color: "#9a5a47" }}>clinic</span>
              </motion.h1>
              <motion.div
                className="h-px w-24 origin-left"
                style={{
                  background:
                    "linear-gradient(90deg, transparent, #c9a55a, transparent)",
                }}
                initial={{ scaleX: 0 }}
                animate={{ scaleX: 1 }}
                transition={{ duration: 0.9, delay: 0.8 }}
              />
              <motion.p
                className="text-xs md:text-sm tracking-[0.3em] uppercase"
                style={{ color: "#8a7570" }}
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 0.6, delay: 1.1 }}
              >
                Beauty · Skin · Care
              </motion.p>
            </div>

            <motion.div
              className="flex gap-2"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 1.3 }}
            >
              {[0, 1, 2].map((i) => (
                <motion.span
                  key={i}
                  className="block w-2 h-2 rounded-full"
                  style={{ background: "#c9886d" }}
                  animate={{ y: [0, -6, 0], opacity: [0.4, 1, 0.4] }}
                  transition={{
                    duration: 1,
                    repeat: Infinity,
                    delay: i * 0.15,
                    ease: "easeInOut",
                  }}
                />
              ))}
            </motion.div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
