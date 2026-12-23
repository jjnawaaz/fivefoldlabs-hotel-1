import { motion } from "motion/react";

import { FlipGridImage } from "./FlipGridImage";

import {
  textReveal,
  signatureContainer,
  signatureLetter,
} from "../../animations/variants";
import { aboutContent } from "../../data/about";
import { sectionIds, sectionLinks } from "../../data/navigation";
import { siteContent, siteIdentity } from "../../data/site";
import { AurelleLogo } from "@/components/ui/AurelleLogo";

export function About() {
  return (
    <section
      id={sectionIds.about}
      className="relative overflow-hidden bg-background px-6 py-24 md:px-12 md:py-32 lg:px-20"
    >
      <div className="mx-auto max-w-[1400px]">
        {/* SECTION HEADING */}
        <motion.div
          variants={textReveal}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.3 }}
          className="mb-16 max-w-4xl md:mb-24"
        >
          <p className="mb-6 text-[10px] font-medium tracking-[0.35em] text-primary">
            {aboutContent.eyebrow}
          </p>

          <h2 className="font-display text-5xl font-light leading-[1.05] tracking-tight text-foreground sm:text-6xl lg:text-8xl">
            {aboutContent.title.firstLine}
            <br />
            {aboutContent.title.secondLine}{" "}
            <span className="italic text-primary">
              {aboutContent.title.accent}
            </span>
          </h2>
        </motion.div>

        {/* MAIN CONTENT */}
        <div className="grid grid-cols-1 items-center gap-16 lg:grid-cols-[1.1fr_0.9fr] lg:gap-24">
          {/* LEFT: FLIP GRID IMAGE */}
          <motion.div
            initial={{ opacity: 0, y: 35, scale: 0.97 }}
            whileInView={{ opacity: 1, y: 0, scale: 1 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{
              duration: 0.9,
              ease: [0.22, 1, 1, 1],
            }}
            className="relative"
          >
            <FlipGridImage />

            <span className="mt-4 block text-[9px] tracking-[0.25em] text-muted">
              {aboutContent.imageCaption}
            </span>
          </motion.div>

          {/* RIGHT: STORY AND BRAND */}
          <div className="flex flex-col lg:pl-4">
            <motion.div
              variants={textReveal}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, amount: 0.2 }}
            >
              <p className="mb-5 text-[10px] tracking-[0.3em] text-primary">
                {aboutContent.storyEyebrow}
              </p>

              <h3 className="max-w-lg font-display text-3xl font-light leading-tight text-foreground sm:text-4xl">
                {aboutContent.storyHeading}
              </h3>

              {aboutContent.storyParagraphs.map((paragraph, index) => (
                <p
                  key={paragraph}
                  className={`text-sm leading-8 text-secondary md:text-base ${
                    index === 0 ? "mt-7" : "mt-5"
                  }`}
                >
                  {paragraph}
                </p>
              ))}

              <a
                href={sectionLinks.rooms}
                className="group mt-9 inline-flex w-fit items-center gap-5 border-b border-primary/50 pb-3 text-[10px] font-medium tracking-[0.2em] text-primary transition-colors duration-300 hover:border-primary-light hover:text-primary-light"
              >
                {aboutContent.storyAction}
                <span className="transition-transform duration-300 group-hover:translate-x-2">
                  →
                </span>
              </a>
            </motion.div>

            {/* BRAND SIGNATURE */}
            <div className="mt-16 flex flex-col items-center border-t border-border pt-12 sm:mt-20 sm:pt-14">
              <AurelleLogo />

              <motion.p
                variants={textReveal}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, amount: 0.5 }}
                className="mt-6 text-[10px] tracking-[0.4em] text-primary"
              >
                {siteIdentity.introName}
              </motion.p>

              {/* LETTER-BY-LETTER WRITING EFFECT */}
              <motion.div
                variants={signatureContainer}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, amount: 0.8 }}
                className="mt-5 flex flex-wrap justify-center font-script text-3xl text-primary-light sm:text-4xl"
              >
                {aboutContent.signature.split("").map((letter, index) => (
                  <motion.span
                    key={`${letter}-${index}`}
                    variants={signatureLetter}
                    className="whitespace-pre"
                  >
                    {letter}
                  </motion.span>
                ))}
              </motion.div>
            </div>
          </div>
        </div>

        {/* BOTTOM SIGNATURE */}
        <motion.div
          variants={textReveal}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.3 }}
          className="mt-16 flex items-center justify-between gap-3 border-t border-border pt-5 md:mt-24 md:pt-7"
        >
          <span className="text-[7px] tracking-[0.15em] text-muted sm:text-[8px] md:text-[9px] md:tracking-[0.25em]">
            {siteContent.hotelStamp}
          </span>

          <span className="font-script text-xl text-primary-light sm:text-2xl md:text-3xl">
            {siteIdentity.signature}
          </span>
        </motion.div>
      </div>
    </section>
  );
}
