import { motion } from "motion/react";
import type { Room } from "../../data/rooms";
import { roomsContent } from "../../data/rooms";
import { sectionLinks } from "../../data/navigation";

interface RoomCardProps extends Omit<Room, "priceLabel"> {
  priceLabel?: string;
  delay?: number;
}

export function RoomCard({
  number,
  name,
  category,
  description,
  mainImage,
  bathroomImage,
  priceLabel = "Rates on request",
  facilities = [],
  delay = 0,
}: RoomCardProps) {
  return (
    <motion.article
      initial={{ opacity: 0, y: 45 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{
        duration: 0.9,
        delay,
        ease: [0.22, 1, 0.36, 1],
      }}
      className="group flex flex-col"
    >
      {/* Main bedroom image */}
      <div className="relative overflow-hidden">
        <div className="aspect-[5/4] overflow-hidden bg-surface">
          <img
            src={mainImage}
            alt={`${name} bedroom`}
            loading="lazy"
            decoding="async"
            className="h-full w-full object-cover transition-transform duration-1000 ease-luxury group-hover:scale-105"
          />
        </div>

        <span className="absolute left-5 top-5 border border-white/30 bg-background-deep/50 px-3 py-2 text-[9px] tracking-[0.25em] text-foreground backdrop-blur-sm">
          {number} / {category.toUpperCase()}
        </span>

        <span className="absolute bottom-4 left-5 text-[9px] tracking-[0.25em] text-white">
          {roomsContent.bedroomLabel}
        </span>
      </div>

      {/* Bathroom image */}
      <div className="relative mt-2 overflow-hidden">
        <div className="aspect-[16/7] overflow-hidden bg-surface">
          <img
            src={bathroomImage}
            alt={`${name} bathroom`}
            loading="lazy"
            decoding="async"
            className="h-full w-full object-cover transition-transform duration-1000 ease-luxury group-hover:scale-105"
          />
        </div>

        <span className="absolute bottom-3 left-4 text-[9px] tracking-[0.25em] text-white">
          {roomsContent.bathroomLabel}
        </span>
      </div>

      {/* Room information */}
      <div className="flex flex-1 flex-col pt-7">
        <div className="flex items-center justify-between gap-4">
          <span className="text-[10px] tracking-[0.3em] text-primary">
            {category.toUpperCase()}
          </span>

          <span className="text-[10px] tracking-[0.15em] text-secondary">
            {priceLabel}
          </span>
        </div>

        <h3 className="mt-4 font-display text-3xl font-light tracking-tight text-foreground sm:text-4xl">
          {name}
        </h3>

        <p className="mt-4 max-w-md text-sm leading-7 text-secondary">
          {description}
        </p>

        {/* Facilities - populated when details are confirmed */}
        {facilities.length > 0 && (
          <div className="mt-6 border-t border-border pt-5">
            <span className="text-[9px] tracking-[0.25em] text-primary">
              {roomsContent.facilitiesLabel}
            </span>

            <div className="mt-4 flex flex-wrap gap-x-5 gap-y-3">
              {facilities.map((facility) => (
                <span key={facility} className="text-xs text-secondary">
                  {facility}
                </span>
              ))}
            </div>
          </div>
        )}

        <div className="mt-auto pt-8">
          <a
            href={sectionLinks.booking}
            className="group/link inline-flex items-center gap-4 text-[10px] tracking-[0.25em] text-primary"
          >
            <span>{roomsContent.enquiryAction}</span>

            <span className="h-px w-8 bg-primary transition-all duration-500 group-hover/link:w-14" />
          </a>
        </div>
      </div>
    </motion.article>
  );
}
