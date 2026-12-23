import { useState, type ReactNode } from "react";
import { AnimatePresence, motion } from "motion/react";
import { AurelleLogo } from "../ui/AurelleLogo";
import { siteIdentity } from "../../data/site";

interface SiteIntroProps {
  children: ReactNode;
}

export function SiteIntro({ children }: SiteIntroProps) {
  const [introComplete, setIntroComplete] = useState(false);

  return (
    <>
      {children}

      <AnimatePresence>
        {!introComplete && (
          <motion.div
            key="site-intro"
            initial={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
            className="fixed inset-0 z-9999 flex flex-col items-center justify-center bg-background-deep"
          >
            <AurelleLogo
              className="h-32 w-32 sm:h-40 sm:w-40"
              onComplete={() => setIntroComplete(true)}
            />

            <motion.p
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.8, duration: 1 }}
              className="mt-8 font-display text-[10px] tracking-[0.45em] text-primary"
            >
              {siteIdentity.introName}
            </motion.p>

            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 0.6 }}
              transition={{ delay: 1.2, duration: 1 }}
              className="mt-2 text-[8px] tracking-[0.35em] text-secondary"
            >
              {siteIdentity.introDescriptor}
            </motion.p>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
