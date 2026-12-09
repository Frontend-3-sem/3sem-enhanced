"use client";

import LogoXL from "../general/LogoXL";
import Button from "../general/Button";
import Link from "next/link";
import { useEffect, useState } from "react";
import Image from "next/image";
import { motion, MotionConfig } from "motion/react";

const heroSwitcher = [
  { url: "/assets/bg/header_bg_1.jpg", alt: "" },
  { url: "/assets/bg/header_bg_2.jpg", alt: "" },
];

function Hero() {
  const [heroImage, setHeroImage] = useState<number | null>(null);

  useEffect(() => {
    setHeroImage(Math.floor(Math.random() * heroSwitcher.length));
  }, []);

  return (
    <MotionConfig reducedMotion="user">
      <section className="flex relative justify-center h-[80svh] overflow-hidden items-center bg-background">
        <motion.div
          className="absolute inset-0"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 2.5, delay: 2, ease: [0.22, 1, 0.36, 1] }}
        >
          {heroImage !== null && (
            <Image
              key={heroSwitcher[heroImage].url}
              src={heroSwitcher[heroImage].url}
              alt={heroSwitcher[heroImage].alt}
              width={1920}
              height={920}
              sizes="100vw"
              className="object-cover object-center w-full h-full"
              loading="eager"
            />
          )}
        </motion.div>
        <motion.div
          className="absolute inset-0 bg-background/70"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{
            duration: 2.5,
            delay: 1,
            ease: [0.22, 1, 0.36, 1],
          }}
        />
        <div className="relative z-10 flex flex-col items-center">
          <LogoXL />

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 1.6, delay: 3 }}
            className="flex mt-8 gap-4 md:gap-5 lg:gap-6"
          >
            <Button
              href="/events"
              variant="secondary"
              type="button"
              className=""
            >
              View Events
            </Button>

            <Button
              href="/booking"
              variant="gradient"
              type="button"
              className=""
            >
              Book table
            </Button>
          </motion.div>
        </div>
      </section>
    </MotionConfig>
  );
}

export default Hero;
