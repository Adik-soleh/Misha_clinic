"use client";

import { useEffect, useRef, useState } from "react";
import { motion, AnimatePresence, PanInfo } from "framer-motion";
import { ChevronLeft, ChevronRight } from "lucide-react";

export type CarouselItem = {
  src: string;
  caption?: string;
};

export function AutoCarousel({
  items,
  interval = 4500,
  aspect = "aspect-[16/9]",
  rounded = "rounded-[2rem]",
  showDots = true,
  showArrows = true,
  showCaption = true,
  className = "",
}: {
  items: CarouselItem[];
  interval?: number;
  aspect?: string;
  rounded?: string;
  showDots?: boolean;
  showArrows?: boolean;
  showCaption?: boolean;
  className?: string;
}) {
  const [index, setIndex] = useState(0);
  const [direction, setDirection] = useState(1);
  const [paused, setPaused] = useState(false);
  const resumeTimer = useRef<number | null>(null);

  useEffect(() => {
    if (items.length <= 1 || paused) return;
    const id = window.setInterval(() => {
      setDirection(1);
      setIndex((i) => (i + 1) % items.length);
    }, interval);
    return () => window.clearInterval(id);
  }, [items.length, interval, paused]);

  useEffect(() => {
    return () => {
      if (resumeTimer.current) window.clearTimeout(resumeTimer.current);
    };
  }, []);

  const pauseTemporarily = (ms = 6000) => {
    setPaused(true);
    if (resumeTimer.current) window.clearTimeout(resumeTimer.current);
    resumeTimer.current = window.setTimeout(() => setPaused(false), ms);
  };

  const goTo = (next: number, dir: number) => {
    const len = items.length;
    const normalized = ((next % len) + len) % len;
    setDirection(dir);
    setIndex(normalized);
    pauseTemporarily();
  };

  const next = () => goTo(index + 1, 1);
  const prev = () => goTo(index - 1, -1);

  const onDragEnd = (_: unknown, info: PanInfo) => {
    const threshold = 60;
    if (info.offset.x < -threshold || info.velocity.x < -400) next();
    else if (info.offset.x > threshold || info.velocity.x > 400) prev();
  };

  if (items.length === 0) return null;

  const slideVariants = {
    enter: (dir: number) => ({ opacity: 0, x: dir > 0 ? 40 : -40, scale: 1.02 }),
    center: { opacity: 1, x: 0, scale: 1 },
    exit: (dir: number) => ({ opacity: 0, x: dir > 0 ? -40 : 40, scale: 1 }),
  };

  return (
    <div
      className={`relative w-full overflow-hidden touch-pan-y select-none ${rounded} ${aspect} ${className}`}
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
    >
      <AnimatePresence initial={false} custom={direction} mode="sync">
        <motion.div
          key={index}
          custom={direction}
          variants={slideVariants}
          initial="enter"
          animate="center"
          exit="exit"
          transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
          drag="x"
          dragConstraints={{ left: 0, right: 0 }}
          dragElastic={0.15}
          onDragEnd={onDragEnd}
          className="absolute inset-0 cursor-grab active:cursor-grabbing"
        >
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={items[index].src}
            alt={items[index].caption ?? ""}
            draggable={false}
            className="h-full w-full object-cover pointer-events-none"
            loading={index === 0 ? "eager" : "lazy"}
          />
          <div className="absolute inset-0 bg-gradient-to-t from-charcoal-800/55 via-charcoal-800/10 to-transparent" />
        </motion.div>
      </AnimatePresence>

      {showCaption && items[index].caption && (
        <div className="pointer-events-none absolute bottom-4 left-4 right-4 md:bottom-6 md:left-6">
          <div className="inline-block rounded-full glass px-4 py-1.5 text-xs md:text-sm font-medium text-charcoal-800">
            {items[index].caption}
          </div>
        </div>
      )}

      {showArrows && items.length > 1 && (
        <>
          <button
            onClick={prev}
            aria-label="Previous slide"
            className="absolute left-3 top-1/2 -translate-y-1/2 h-9 w-9 md:h-11 md:w-11 rounded-full bg-cream-50/80 hover:bg-cream-50 text-charcoal-800 shadow-md backdrop-blur flex items-center justify-center transition-all hover:scale-105"
          >
            <ChevronLeft size={18} />
          </button>
          <button
            onClick={next}
            aria-label="Next slide"
            className="absolute right-3 top-1/2 -translate-y-1/2 h-9 w-9 md:h-11 md:w-11 rounded-full bg-cream-50/80 hover:bg-cream-50 text-charcoal-800 shadow-md backdrop-blur flex items-center justify-center transition-all hover:scale-105"
          >
            <ChevronRight size={18} />
          </button>
        </>
      )}

      {showDots && items.length > 1 && (
        <div className="absolute bottom-4 right-4 md:bottom-6 md:right-6 flex gap-1.5">
          {items.map((_, i) => (
            <button
              key={i}
              onClick={() => goTo(i, i > index ? 1 : -1)}
              aria-label={`Slide ${i + 1}`}
              className={`h-1.5 rounded-full transition-all ${
                i === index ? "w-6 bg-cream-50" : "w-1.5 bg-cream-50/50 hover:bg-cream-50/80"
              }`}
            />
          ))}
        </div>
      )}
    </div>
  );
}
