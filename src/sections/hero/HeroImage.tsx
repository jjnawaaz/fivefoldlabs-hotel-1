import { motion, useTransform, type MotionValue } from "motion/react";

interface HeroImageProps {
  src: string;
  alt: string;
  index: number;
  total: number;
  progress: MotionValue<number>;
}

const clamp = (value: number) => Math.max(0, Math.min(1, value));

const smooth = (value: number) => {
  const t = clamp(value);
  return t * t * (3 - 2 * t);
};

export function HeroImage({
  src,
  alt,
  index,
  total,
  progress,
}: HeroImageProps) {
  const clipPath = useTransform(progress, (value) => {
    // The first image is visible immediately.
    if (index === 0) {
      return "inset(0% 0% 0% 0%)";
    }

    // Each image gets its own scroll interval.
    const segmentProgress = value * (total - 1) - (index - 1);

    const reveal = smooth(segmentProgress);
    const hiddenAmount = (1 - reveal) * 100;

    // Reveal from bottom to top.
    return `inset(${hiddenAmount}% 0% 0% 0%)`;
  });

  const scale = useTransform(progress, (value) => {
    if (index === 0) return 1;

    const segmentProgress = clamp(value * (total - 1) - (index - 1));

    return 1.06 - segmentProgress * 0.06;
  });

  return (
    <motion.div
      style={{
        clipPath,
        zIndex: index + 1,
      }}
      className="absolute inset-0 h-full w-full overflow-hidden"
    >
      <motion.img
        src={src}
        alt={alt}
        loading={index === 0 ? "eager" : "lazy"}
        fetchPriority={index === 0 ? "high" : "low"}
        decoding="async"
        style={{ scale }}
        className="h-full w-full object-cover"
        draggable={false}
      />
    </motion.div>
  );
}
