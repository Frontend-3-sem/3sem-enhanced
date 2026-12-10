"use client";

import { useState, useEffect } from "react";
import { usePathname } from "next/navigation";
import { AnimatePresence, motion } from "motion/react";

export default function Loader({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    setIsLoading(true);
    const timer = setTimeout(() => {
      setIsLoading(false);
    }, 1000);

    return () => clearTimeout(timer);
  }, [pathname]);

  return (
    <>
      {/* AI-bidrag: ChatGPT har foreslået brugen af AnimatePresence til fade-out-animationen. */}
      {/* Derefter undersøgt nærmere i dokumentationen */}
      <AnimatePresence>
        {isLoading && (
          <motion.div
            className="fixed inset-0 z-50 flex items-center justify-center bg-background"
            initial={{ opacity: 1 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 1, ease: "easeOut" }}
          >
            <img src="/assets/loader/madbars.gif" alt="Loading..." />
          </motion.div>
        )}
      </AnimatePresence>

      <div className={isLoading ? "invisible" : "visible"}>{children}</div>
    </>
  );
}
