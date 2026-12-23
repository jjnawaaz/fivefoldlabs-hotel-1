import { motion } from "motion/react";

export function App() {
  return (
    <main className="min-h-screen bg-background flex items-center justify-center">
      <div className="text-center space-y-6">
        <motion.h1
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1 }}
          className="font-display text-hero text-primary"
        >
          Luxury Hotel
        </motion.h1>

        <p className="font-script text-5xl text-foreground">
          An unforgettable experience
        </p>

        <p className="font-body text-secondary">
          Experience luxury. Experience comfort.
        </p>

        <button className="rounded-pill bg-primary px-8 py-3 text-background-deep hover:bg-primary-light transition-colors">
          Discover More
        </button>
      </div>
    </main>
  );
}
