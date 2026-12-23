import { motion } from "motion/react";
import { RoomCard } from "./RoomCard";
import { sectionIds } from "../../data/navigation";
import { rooms, roomsContent } from "../../data/rooms";

export function Rooms() {
  return (
    <section
      id={sectionIds.rooms}
      className="relative overflow-hidden bg-background px-6 py-24 md:px-12 md:py-32 lg:px-20"
    >
      <div className="mx-auto max-w-[1400px]">
        {/* Section heading */}
        <div className="mb-16 grid grid-cols-1 items-end gap-8 md:mb-20 md:grid-cols-2">
          <div>
            <motion.span
              initial={{ opacity: 0, y: 15 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.7 }}
              className="text-[10px] tracking-[0.35em] text-primary"
            >
              {roomsContent.eyebrow}
            </motion.span>

            <motion.h2
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{
                duration: 0.9,
                delay: 0.1,
                ease: [0.22, 1, 0.36, 1],
              }}
              className="mt-6 max-w-xl font-display text-section font-light text-foreground"
            >
              {roomsContent.title}
              <span className="block text-primary">
                {roomsContent.titleAccent}
              </span>
            </motion.h2>
          </div>

          <motion.div
            initial={{ opacity: 0, y: 25 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{
              duration: 0.8,
              delay: 0.2,
              ease: [0.22, 1, 0.36, 1],
            }}
            className="max-w-md md:ml-auto"
          >
            <p className="text-sm leading-8 text-secondary">
              {roomsContent.description}
            </p>
          </motion.div>
        </div>

        {/* Room cards */}
        <div className="grid grid-cols-1 gap-12 md:grid-cols-2 md:gap-x-6 md:gap-y-16 lg:grid-cols-3 lg:gap-x-8">
          {rooms.map((room, index) => (
            <RoomCard key={room.number} {...room} delay={index * 0.15} />
          ))}
        </div>

        {/* Bottom signature */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 1 }}
          className="mt-20 flex flex-col items-center gap-4 border-t border-border pt-10 text-center"
        >
          <span className="font-script text-3xl text-primary">
            {roomsContent.footerSignature}
          </span>

          <span className="text-[9px] tracking-[0.35em] text-muted">
            {roomsContent.footerLabel}
          </span>
        </motion.div>
      </div>
    </section>
  );
}
