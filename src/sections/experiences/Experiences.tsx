import { motion } from "motion/react";
import { experiences, experiencesContent } from "../../data/experiences";
import { sectionIds } from "../../data/navigation";

const revealTransition = {
  duration: 0.9,
  ease: [0.22, 1, 0.36, 1] as const,
};

export function Experiences() {
  return (
    <section
      id={sectionIds.experiences}
      className="overflow-hidden border-y border-border bg-background-deep px-6 py-section md:px-12 lg:px-20"
    >
      <div className="mx-auto max-w-360">
        {/* SECTION INTRO */}
        <div className="mb-14 flex flex-col justify-between gap-8 md:mb-20 md:flex-row md:items-end">
          <motion.div
            initial={{ opacity: 0, x: -60 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={revealTransition}
          >
            <p className="mb-5 text-xs tracking-[0.3em] text-primary">
              {experiencesContent.eyebrow}
            </p>

            <h2 className="font-display text-section text-foreground">
              {experiencesContent.title}
            </h2>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 60 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ ...revealTransition, delay: 0.15 }}
            className="max-w-sm md:pb-2"
          >
            <p className="font-display text-2xl font-light leading-snug text-foreground md:text-3xl">
              {experiencesContent.lead}
              <span className="text-primary">{experiencesContent.accent}</span>
            </p>

            <p className="mt-4 text-sm leading-7 text-secondary">
              {experiencesContent.description}
            </p>
          </motion.div>
        </div>

        {/* GUEST REVIEWS */}
        <div className="grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
          {experiences.map((experience, index) => (
            <motion.article
              key={experience.id}
              initial={{
                opacity: 0,
                x: index % 2 === 0 ? -65 : 65,
              }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{
                ...revealTransition,
                delay: index * 0.12,
              }}
              className="group relative flex min-h-[370px] flex-col justify-between overflow-hidden border border-border bg-background px-7 py-8 transition-colors duration-500 hover:border-primary-dark md:px-8 md:py-9"
            >
              {/* DECORATIVE QUOTE */}
              <div className="pointer-events-none absolute -right-2 -top-10 select-none font-display text-[180px] font-light leading-none text-primary/[0.06] transition-colors duration-500 group-hover:text-primary/[0.1]">
                “
              </div>

              <div className="relative z-10">
                {/* RATING */}
                <div
                  className="mb-8 flex items-center gap-1"
                  aria-label={`${experience.rating} out of 5 stars`}
                >
                  {Array.from({ length: 5 }, (_, index) => (
                    <span
                      key={index}
                      className={`text-sm ${
                        index < experience.rating
                          ? "text-primary"
                          : "text-muted"
                      }`}
                    >
                      ★
                    </span>
                  ))}
                </div>

                {/* REVIEW */}
                <p className="font-display text-xl font-light leading-relaxed text-foreground md:text-2xl">
                  “{experience.review}”
                </p>
              </div>

              {/* GUEST DETAILS */}
              <div className="relative z-10 mt-12 border-t border-border pt-6">
                <div className="flex items-end justify-between gap-4">
                  <div>
                    <h3 className="font-display text-lg font-normal text-foreground">
                      {experience.name}
                    </h3>

                    <p className="mt-2 text-[10px] tracking-[0.16em] text-primary">
                      {experience.stay.toUpperCase()}
                    </p>
                  </div>

                  <p className="shrink-0 text-[10px] tracking-wider text-muted">
                    {experience.date}
                  </p>
                </div>
              </div>
            </motion.article>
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
            {experiencesContent.footerTitle}
          </p>

          <p className="text-[10px] tracking-[0.25em] text-primary">
            {experiencesContent.footerLabel}
          </p>
        </motion.div>
      </div>
    </section>
  );
}
