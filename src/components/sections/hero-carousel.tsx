"use client";

import { useState, useEffect, useCallback, useRef } from "react";
import { useTranslations } from "next-intl";
import Image from "next/image";
import { Link } from "@/i18n/navigation";
import { motion, AnimatePresence } from "motion/react";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { PiArrowRight, PiCaretDown } from "react-icons/pi";
import type { CarouselSlide } from "@/types/api";

const AUTO_PLAY_INTERVAL = 6000; // 6 seconds

interface HeroCarouselProps {
  slides: CarouselSlide[];
  /** Fallback image if no slides configured */
  fallbackImage?: string;
}

export function HeroCarousel({ slides, fallbackImage }: HeroCarouselProps) {
  const t = useTranslations("home.hero");
  const [activeIndex, setActiveIndex] = useState(0);
  const [direction, setDirection] = useState<1 | -1>(1);
  const timerRef = useRef<ReturnType<typeof setInterval> | null>(null);
  const touchStartX = useRef(0);

  const hasSlides = slides.length > 0;
  const currentSlide = hasSlides ? slides[activeIndex] : null;

  // Auto-play
  const startTimer = useCallback(() => {
    if (!hasSlides || slides.length <= 1) return;
    if (timerRef.current) clearInterval(timerRef.current);
    timerRef.current = setInterval(() => {
      setDirection(1);
      setActiveIndex((prev) => (prev + 1) % slides.length);
    }, AUTO_PLAY_INTERVAL);
  }, [hasSlides, slides.length]);

  const stopTimer = useCallback(() => {
    if (timerRef.current) {
      clearInterval(timerRef.current);
      timerRef.current = null;
    }
  }, []);

  useEffect(() => {
    startTimer();
    return stopTimer;
  }, [startTimer, stopTimer]);

  const goTo = useCallback(
    (index: number) => {
      setDirection(index > activeIndex ? 1 : -1);
      setActiveIndex(index);
      startTimer(); // Reset timer on manual interaction
    },
    [activeIndex, startTimer]
  );

  // Swipe support
  const handleTouchStart = (e: React.TouchEvent) => {
    touchStartX.current = e.touches[0].clientX;
    stopTimer();
  };
  const handleTouchEnd = (e: React.TouchEvent) => {
    const diff = touchStartX.current - e.changedTouches[0].clientX;
    if (Math.abs(diff) > 50) {
      if (diff > 0) {
        // Swipe left → next
        setDirection(1);
        setActiveIndex((prev) => (prev + 1) % slides.length);
      } else {
        // Swipe right → prev
        setDirection(-1);
        setActiveIndex((prev) => (prev - 1 + slides.length) % slides.length);
      }
    }
    startTimer();
  };

  // Slide animation variants
  const slideVariants = {
    enter: (dir: number) => ({ x: dir > 0 ? "8%" : "-8%", opacity: 0 }),
    center: { x: 0, opacity: 1 },
    exit: (dir: number) => ({ x: dir > 0 ? "-8%" : "8%", opacity: 0 }),
  };

  // Text to display
  const title = currentSlide?.title || t("title");
  const subtitle = currentSlide?.subtitle || t("subtitle");
  const bgImage = currentSlide?.image?.url || fallbackImage;

  return (
    <section
      className={cn(
        "relative w-full overflow-hidden",
        bgImage ? "bg-foreground" : "bg-linear-to-r from-brand-700 via-brand-600 to-brand-500"
      )}
      onMouseEnter={stopTimer}
      onMouseLeave={startTimer}
      onFocus={stopTimer}
      onBlur={startTimer}
      onTouchStart={hasSlides ? handleTouchStart : undefined}
      onTouchEnd={hasSlides ? handleTouchEnd : undefined}
    >
      {/* Background images with crossfade */}
      <AnimatePresence custom={direction} mode="popLayout">
        <motion.div
          key={activeIndex}
          custom={direction}
          variants={slideVariants}
          initial="enter"
          animate="center"
          exit="exit"
          transition={{ duration: 0.7, ease: "easeInOut" }}
          className="absolute inset-0"
        >
          {bgImage && (
            <Image
              src={bgImage}
              alt={title}
              fill
              className="object-cover"
              loading={activeIndex === 0 ? "eager" : "lazy"}
              fetchPriority={activeIndex === 0 ? "high" : "auto"}
            />
          )}
        </motion.div>
      </AnimatePresence>

      {/* Dark gradient overlay */}
      <div
        className={cn(
          "absolute inset-0 z-[1]",
          bgImage
            ? "bg-linear-to-r from-black/65 to-black/30"
            : "bg-linear-to-r from-black/20 to-transparent"
        )}
      />

      {/* Content */}
      <div className="relative z-10 mx-auto flex min-h-125 max-w-7xl items-center px-4 py-20 sm:min-h-150 sm:px-8 sm:py-24 lg:min-h-175 lg:px-8 lg:py-32">
        <div className="w-full text-center md:max-w-[600px] md:text-left">
          <AnimatePresence mode="wait" custom={direction}>
            <motion.div
              key={activeIndex}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.5, ease: "easeOut" }}
            >
              <h1 className="text-3xl font-black leading-tight tracking-tight text-white drop-shadow-lg sm:text-4xl lg:text-5xl xl:text-6xl">
                {title}
              </h1>
              <p className="mt-6 text-base font-medium leading-relaxed text-gray-100 drop-shadow-md sm:text-lg md:text-xl">
                {subtitle}
              </p>
            </motion.div>
          </AnimatePresence>

          {/* CTA buttons */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease: "easeOut", delay: 0.3 }}
            className="mt-8 flex flex-col gap-3 sm:flex-row sm:justify-center md:justify-start"
          >
            <motion.div
              whileHover={{ y: -2 }}
              transition={{ type: "spring", stiffness: 400, damping: 25 }}
            >
              <Link href="/anmeldung">
                <Button
                  size="lg"
                  className="h-12 w-full rounded-lg bg-primary px-8 text-base font-bold text-white shadow-lg shadow-primary/40 transition-all hover:bg-primary/90 sm:w-auto"
                >
                  {t("cta")}
                  <PiArrowRight className="ml-2 size-4" />
                </Button>
              </Link>
            </motion.div>
            <motion.div
              whileHover={{ y: -2 }}
              transition={{ type: "spring", stiffness: 400, damping: 25 }}
            >
              <Link href="/fuehrerscheine">
                <Button
                  size="lg"
                  variant="outline"
                  className="h-12 w-full rounded-lg border border-white/30 bg-white/10 px-8 text-base font-bold text-white backdrop-blur-md transition-all hover:bg-white/20 hover:text-white sm:w-auto"
                >
                  {t("learnMore")}
                  <PiCaretDown className="ml-2 size-4" />
                </Button>
              </Link>
            </motion.div>
          </motion.div>
        </div>
      </div>

      {/* Dot indicators */}
      {hasSlides && slides.length > 1 && (
        <div className="absolute bottom-6 left-1/2 z-10 flex -translate-x-1/2 gap-2 sm:bottom-8">
          {slides.map((_, i) => (
            <button
              key={i}
              onClick={() => goTo(i)}
              aria-label={`Slide ${i + 1}`}
              className={cn(
                "h-2 rounded-full transition-all duration-300",
                i === activeIndex
                  ? "w-8 bg-white"
                  : "w-2 bg-white/40 hover:bg-white/70"
              )}
            />
          ))}
        </div>
      )}

      {/* Live region for screen reader slide announcements */}
      <div role="status" aria-live="polite" aria-atomic="true" className="sr-only">
        {`Slide ${activeIndex + 1} / ${slides.length}: ${title}`}
      </div>

      {/* Progress bar */}
      {hasSlides && slides.length > 1 && (
        <div className="absolute bottom-0 left-0 z-10 h-0.5 w-full bg-white/10">
          <motion.div
            key={activeIndex}
            className="h-full bg-white/50"
            initial={{ width: "0%" }}
            animate={{ width: "100%" }}
            transition={{ duration: AUTO_PLAY_INTERVAL / 1000, ease: "linear" }}
          />
        </div>
      )}
    </section>
  );
}
