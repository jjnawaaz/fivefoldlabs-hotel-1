import { useRef, useState } from "react";
import {
  AnimatePresence,
  motion,
  useMotionValueEvent,
  useScroll,
} from "motion/react";

import { HeroImage } from "./HeroImage";
import { heroContent, heroSlides } from "../../data/hero";
import { sectionIds, sectionLinks } from "../../data/navigation";

const clamp = (value: number) => Math.max(0, Math.min(1, value));

const textVariants = {
  hidden: {
    opacity: 0,
    y: 28,
  },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.7,
      ease: [0.22, 1, 0.36, 1] as const,
    },
  },
  exit: {
    opacity: 0,
    y: -20,
    transition: {
      duration: 0.35,
      ease: [0.22, 1, 0.36, 1] as const,
    },
  },
};

export function Hero() {
  const sectionRef = useRef<HTMLElement>(null);
  const [activeIndex, setActiveIndex] = useState(0);

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start start", "end end"],
  });

  // Update the text when the next image reaches the midpoint.
  useMotionValueEvent(scrollYProgress, "change", (latest) => {
    const position = clamp(latest) * (heroSlides.length - 1);

    const nextIndex = Math.min(
      heroSlides.length - 1,
      Math.floor(position + 0.5),
    );

    setActiveIndex((previous) =>
      previous === nextIndex ? previous : nextIndex,
    );
  });

  const activeSlide = heroSlides[activeIndex] ?? heroSlides[0]!;

  return (
    <section
      ref={sectionRef}
      id={sectionIds.home}
      className="relative h-[500svh] bg-background"
    >
      <div className="sticky top-0 h-[100svh] overflow-hidden">
        {/* FULL-SCREEN IMAGE SEQUENCE */}
        <div className="absolute inset-0">
          {heroSlides.map((slide, index) => (
            <HeroImage
              key={slide.src}
              src={slide.src}
              alt={slide.alt}
              index={index}
              total={heroSlides.length}
              progress={scrollYProgress}
            />
          ))}
        </div>

        {/* OVERALL IMAGE OVERLAY */}
        <div className="pointer-events-none absolute inset-0 z-10 bg-background/20" />

        {/* LEFT TEXT GRADIENT */}
        <div className="pointer-events-none absolute inset-y-0 left-0 z-20 w-full bg-gradient-to-r from-background/90 via-background/55 to-transparent lg:w-[55%]" />

        {/* RIGHT TEXT GRADIENT */}
        <div className="pointer-events-none absolute inset-y-0 right-0 z-20 hidden w-[45%] bg-gradient-to-l from-background/85 via-background/35 to-transparent lg:block" />

        {/* LEFT CONTENT */}
        <div className="absolute left-0 top-[38%] z-30 w-[88%] -translate-y-1/2 px-7 sm:px-12 lg:left-[5vw] lg:top-1/2 lg:w-[30vw] lg:px-0">
          <AnimatePresence mode="wait" initial={false}>
            <motion.div
              key={`left-${activeIndex}`}
              variants={textVariants}
              initial="hidden"
              animate="visible"
              exit="exit"
            >
              <span className="mb-5 block text-[10px] font-medium tracking-[0.3em] text-primary-light">
                {activeSlide.leftEyebrow}
              </span>

              <h1 className="font-display text-5xl font-light leading-[0.95] tracking-tight text-foreground drop-shadow-lg sm:text-6xl xl:text-7xl">
                {activeSlide.leftTitle}
                <span className="mt-2 block italic text-primary-light">
                  {activeSlide.leftAccent}
                </span>
                {activeSlide.leftEnding}
              </h1>

              <p className="mt-6 max-w-sm text-xs leading-7 text-foreground/85 drop-shadow-md sm:text-sm">
                {activeSlide.leftDescription}
              </p>
            </motion.div>
          </AnimatePresence>
        </div>

        {/* RIGHT CONTENT */}
        <div className="absolute bottom-8 right-7 z-30 w-[82%] sm:right-12 lg:bottom-auto lg:right-[5vw] lg:top-1/2 lg:w-[23vw] lg:-translate-y-1/2">
          <AnimatePresence mode="wait" initial={false}>
            <motion.div
              key={`right-${activeIndex}`}
              variants={textVariants}
              initial="hidden"
              animate="visible"
              exit="exit"
            >
              <span className="mb-4 block text-[10px] font-medium tracking-[0.3em] text-primary-light">
                {activeSlide.rightEyebrow}
              </span>

              <p className="max-w-sm text-xs leading-7 text-foreground/90 drop-shadow-md sm:text-sm">
                {activeSlide.rightDescription}
              </p>

              <a
                href={sectionLinks.rooms}
                className="group mt-6 inline-flex items-center gap-4 text-[10px] font-medium tracking-[0.2em] text-primary-light transition-colors duration-300 hover:text-foreground"
              >
                {heroContent.roomAction}
                <span className="transition-transform duration-300 group-hover:translate-x-2">
                  →
                </span>
              </a>

              <div className="mt-8 hidden lg:block">
                <span className="font-script text-3xl text-primary-light xl:text-4xl">
                  {heroContent.signature}
                </span>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>

        {/* SCROLL INDICATOR */}
        <div className="absolute bottom-7 left-1/2 z-30 hidden -translate-x-1/2 flex-col items-center gap-3 lg:flex">
          <span className="text-[9px] tracking-[0.3em] text-foreground/70">
            {heroContent.scrollPrompt}
          </span>

          <div className="h-12 w-px overflow-hidden bg-foreground/20">
            <motion.div
              className="h-full w-full origin-top bg-primary"
              animate={{ scaleY: [0, 1, 0] }}
              transition={{
                duration: 1.8,
                repeat: Infinity,
                ease: "easeInOut",
              }}
            />
          </div>
        </div>
      </div>
    </section>
  );
}
