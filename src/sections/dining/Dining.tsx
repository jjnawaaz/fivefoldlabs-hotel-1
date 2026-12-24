import { motion } from "motion/react";
import { diningContent, diningImages } from "../../data/dining";
import { sectionIds } from "../../data/navigation";

const revealTransition = {
  duration: 1,
  ease: [0.22, 1, 0.36, 1] as const,
};

export function Dining() {
  return (
    <section
      id={sectionIds.dining}
      className="overflow-hidden px-6 py-section md:px-12 lg:px-20"
    >
      <div className="mx-auto max-w-360">
        {/* SECTION INTRO */}
        <div className="mb-14 flex flex-col justify-between gap-8 md:mb-20 md:flex-row md:items-end">
          <motion.div
            initial={{ opacity: 0, x: -70 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={revealTransition}
          >
            <p className="mb-5 text-xs tracking-[0.3em] text-primary">
              {diningContent.eyebrow}
            </p>

            <h2 className="font-display text-4xl sm:text-5xl md:text-section text-foreground">
              {diningContent.title}
            </h2>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 70 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ ...revealTransition, delay: 0.15 }}
            className="max-w-sm md:pb-2"
          >
            <p className="font-display text-xl font-light leading-snug text-foreground sm:text-2xl md:text-3xl">
              {diningContent.lead}
              <span className="text-primary">{diningContent.accent}</span>
            </p>

            <p className="mt-3 text-xs leading-6 text-secondary sm:mt-4 sm:text-sm sm:leading-7">
              {diningContent.description}
            </p>
          </motion.div>
        </div>

        {/* MOBILE COLLAGE */}
        <div className="grid grid-cols-2 gap-3 md:hidden">
          {diningImages.map((item, index) => (
            <motion.div
              key={item.src}
              initial={{
                opacity: 0,
                x: item.direction === "left" ? -55 : 55,
              }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{
                ...revealTransition,
                delay: index * 0.08,
              }}
              className={`group relative overflow-hidden rounded-md bg-background-deep ${
                index === 0 || index === 5
                  ? "col-span-2 aspect-[16/9]"
                  : "aspect-[4/5]"
              }`}
            >
              <img
                src={item.src}
                alt={item.label}
                loading="lazy"
                decoding="async"
                className="h-full w-full object-cover transition-transform duration-1000 ease-luxury group-hover:scale-105"
              />

              <div className="absolute inset-0 bg-gradient-to-t from-background-deep/90 via-background-deep/10 to-transparent" />

              <div className="absolute inset-x-0 bottom-0 p-3 sm:p-4">
                <p className="text-[9px] tracking-[0.22em] text-primary">
                  {item.label}
                </p>

                <p className="mt-1 font-display text-base font-light leading-snug text-foreground sm:mt-2 sm:text-lg">
                  {item.detail}
                </p>
              </div>
            </motion.div>
          ))}
        </div>

        {/* DESKTOP COLLAGE */}
        <div className="relative hidden h-[760px] grid-cols-12 grid-rows-12 gap-3 md:grid lg:h-[850px]">
          {diningImages.map((item, index) => (
            <motion.div
              key={item.src}
              initial={{
                opacity: 0,
                x: item.direction === "left" ? -75 : 75,
              }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{
                ...revealTransition,
                delay: index * 0.1,
              }}
              className="group relative min-h-0 min-w-0 overflow-hidden rounded-md bg-background-deep"
              style={{
                gridColumn: item.gridColumn,
                gridRow: item.gridRow,
              }}
            >
              <img
                src={item.src}
                alt={item.label}
                loading="lazy"
                decoding="async"
                className="h-full w-full object-cover transition-transform duration-1000 ease-luxury group-hover:scale-105"
              />

              <div className="absolute inset-0 bg-gradient-to-t from-background-deep/95 via-background-deep/10 to-transparent opacity-90 transition-opacity duration-700 group-hover:opacity-100" />

              <div className="absolute inset-x-0 bottom-0 p-4 lg:p-7">
                <p className="text-[9px] tracking-[0.22em] text-primary lg:text-[10px]">
                  {item.label}
                </p>

                <p className="mt-2 max-w-xs font-display text-lg font-light leading-snug text-foreground lg:text-2xl">
                  {item.detail}
                </p>
              </div>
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
          <p className="font-display text-xl font-light text-foreground sm:text-2xl">
            {diningContent.footerTitle}
          </p>

          <p className="text-[10px] tracking-[0.25em] text-primary">
            {diningContent.footerLabel}
          </p>
        </motion.div>
      </div>
    </section>
  );
}
