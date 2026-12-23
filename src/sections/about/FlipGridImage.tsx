import { useRef, useState } from "react";
import { motion, useInView } from "motion/react";
import { flipTileVariants } from "../../animations/variants";
import { aboutImages } from "../../data/about";

const GRID_SIZE = 4;
const TOTAL_TILES = GRID_SIZE * GRID_SIZE;

export function FlipGridImage() {
  const containerRef = useRef<HTMLDivElement>(null);
  const shouldLoadImages = useInView(containerRef, {
    once: true,
    margin: "300px 0px",
  });

  const [flipOrder] = useState(() => {
    const order = Array.from({ length: TOTAL_TILES }, (_, index) => index);

    for (let i = order.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [order[i], order[j]] = [order[j]!, order[i]!];
    }

    return order;
  });

  return (
    <div
      ref={containerRef}
      className="relative aspect-[4/5] w-full overflow-hidden bg-background-deep"
      style={{ perspective: "1200px" }}
    >
      <div className="absolute inset-0 grid grid-cols-4 grid-rows-4 gap-[2px] bg-background-deep">
        {Array.from({ length: TOTAL_TILES }, (_, index) => {
          const row = Math.floor(index / GRID_SIZE);
          const column = index % GRID_SIZE;

          const randomPosition = flipOrder.indexOf(index);
          const delay = randomPosition * 0.12;

          const backgroundPosition = `${
            (column / (GRID_SIZE - 1)) * 100
          }% ${(row / (GRID_SIZE - 1)) * 100}%`;

          return (
            <div
              key={index}
              className="relative min-h-0 min-w-0 overflow-hidden"
              style={{ perspective: "800px" }}
            >
              <motion.div
                variants={flipTileVariants(delay)}
                initial="hidden"
                whileInView="visible"
                className="relative h-full w-full"
                style={{ transformStyle: "preserve-3d" }}
              >
                {/* FRONT IMAGE */}
                <div
                  className="absolute inset-0"
                  style={{
                    backgroundImage: shouldLoadImages
                      ? `url("${aboutImages.front}")`
                      : undefined,
                    backgroundSize: "400% 400%",
                    backgroundPosition,
                    backgroundRepeat: "no-repeat",
                    backfaceVisibility: "hidden",
                  }}
                >
                  <div className="absolute inset-0 bg-[#1A1E23]/10" />
                </div>

                {/* BACK IMAGE */}
                <div
                  className="absolute inset-0"
                  style={{
                    backgroundImage: shouldLoadImages
                      ? `url("${aboutImages.back}")`
                      : undefined,
                    backgroundSize: "400% 400%",
                    backgroundPosition,
                    backgroundRepeat: "no-repeat",
                    transform: "rotateY(180deg)",
                    backfaceVisibility: "hidden",
                  }}
                >
                  <div className="absolute inset-0 bg-[#1A1E23]/10" />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#1A1E23]/20 to-transparent" />
                </div>
              </motion.div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
