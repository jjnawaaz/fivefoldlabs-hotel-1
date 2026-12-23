import { motion } from "motion/react";
import { galleryContent, galleryImages } from "../../data/gallery";
import { sectionIds } from "../../data/navigation";
import { siteContent } from "../../data/site";

const revealTransition = {
  duration: 1,
  ease: [0.22, 1, 0.36, 1] as const,
};

export function Gallery() {
  return (
    <section
      id={sectionIds.gallery}
      className="overflow-hidden px-6 py-section md:px-12 lg:px-20"
    >
      <div className="mx-auto max-w-360">
        {/* SECTION INTRO */}
        <div className="mb-14 flex flex-col justify-between gap-8 md:mb-20 md:flex-row md:items-end">
          <motion.div
            initial={{ opacity: 0, x: -65 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={revealTransition}
          >
            <p className="mb-5 text-xs tracking-[0.3em] text-primary">
              {galleryContent.eyebrow}
            </p>

            <h2 className="font-display text-section text-foreground">
              {galleryContent.title}
            </h2>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 65 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ ...revealTransition, delay: 0.15 }}
            className="max-w-sm md:pb-2"
          >
            <p className="font-display text-2xl font-light leading-snug text-foreground md:text-3xl">
              {galleryContent.lead}
              <span className="text-primary">{galleryContent.accent}</span>
            </p>

            <p className="mt-4 text-sm leading-7 text-secondary">
              {galleryContent.description}
            </p>
          </motion.div>
        </div>

        {/* MOBILE LAYOUT */}
        <div className="grid grid-cols-2 gap-3 md:hidden">
          {galleryImages.map((item, index) => (
            <motion.div
              key={item.src}
              initial={{ opacity: 0, x: item.direction }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{
                ...revealTransition,
                delay: index * 0.1,
              }}
              className={`group relative overflow-hidden bg-background-deep ${
                index === 0 || index === 3
                  ? "col-span-2 aspect-[16/9]"
                  : "aspect-[4/5]"
              }`}
            >
              <img
                src={item.src}
                alt={item.alt}
                loading="lazy"
                decoding="async"
                className="h-full w-full object-cover transition-transform duration-1000 ease-luxury group-hover:scale-105"
              />

              <div className="absolute inset-0 bg-gradient-to-t from-background-deep/75 via-transparent to-transparent" />

              <p className="absolute bottom-5 left-5 text-[10px] tracking-[0.24em] text-foreground">
                {item.label}
              </p>
            </motion.div>
          ))}
        </div>

        {/* DESKTOP EDITORIAL LAYOUT */}
        <div className="relative hidden h-[760px] grid-cols-12 grid-rows-12 gap-4 md:grid lg:h-[900px]">
          {galleryImages.map((item, index) => (
            <motion.div
              key={item.src}
              initial={{ opacity: 0, x: item.direction }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{
                ...revealTransition,
                delay: index * 0.12,
              }}
              className="group relative min-h-0 min-w-0 overflow-hidden bg-background-deep"
              style={{
                gridColumn: item.gridColumn,
                gridRow: item.gridRow,
              }}
            >
              <img
                src={item.src}
                alt={item.alt}
                loading="lazy"
                decoding="async"
                className="h-full w-full object-cover transition-transform duration-1000 ease-luxury group-hover:scale-105"
              />

              <div className="absolute inset-0 bg-gradient-to-t from-background-deep/75 via-transparent to-transparent opacity-80 transition-opacity duration-700 group-hover:opacity-100" />

              <div className="absolute bottom-0 left-0 p-6 lg:p-8">
                <p className="text-[10px] tracking-[0.25em] text-foreground">
                  {item.label}
                </p>
              </div>

              <div className="pointer-events-none absolute inset-3 border border-foreground/0 transition-all duration-700 group-hover:inset-5 group-hover:border-foreground/30" />
            </motion.div>
          ))}
        </div>

        {/* SECTION FOOTER */}
        <motion.div
          initial={{ opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.5 }}
          transition={revealTransition}
          className="mt-12 flex flex-col justify-between gap-4 border-t border-border pt-6 sm:flex-row sm:items-center"
        >
          <p className="font-display text-2xl font-light text-foreground">
            {galleryContent.footerTitle}
          </p>

          <p className="text-[10px] tracking-[0.25em] text-primary">
            {siteContent.hotelStamp}
          </p>
        </motion.div>
      </div>
    </section>
  );
}
