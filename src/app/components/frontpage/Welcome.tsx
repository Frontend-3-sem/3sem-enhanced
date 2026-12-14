"use client";

// Utils

// Next
import { motion } from "motion/react";
import Image from "next/image";
import { useState, useEffect, useId } from "react";

// Components
import SectionGeneral from "../general/SectionGeneral";

const images = [
  {
    src: "/assets/content-img/thumb1.jpg",
    alt: "Restaurant table",
    title: "Night club",
    text: "There are many variations of passages of Lorem Ipsum available, but the majority have suffered alteration in some form, by injected humour, or randomised words which don't look even slightly believable.",
    icon: "/assets/icon/dancingIcon.svg",
    iconAlt: "Dancing logo",
  },
  {
    src: "/assets/content-img/reastaurant_1.jpg",
    alt: "Two plates of food",
    title: "Restaurant",
    text: "It is a long established fact that a reader will be distracted by the readable content of a page when looking at its layout. The point of using Lorem Ipsum is that it has a more-or-less normal distribution.",
    icon: "/assets/icon/restaurantIcon.svg",
    iconAlt: "Restaurant icon",
  },
  {
    src: "/assets/content-img/thumb2.jpg",
    alt: "Woman with a drink at the bar",
    title: "Bar",
    text: "Contrary to popular belief, Lorem Ipsum is not simply random text. It has roots in a piece of classical Latin literature from 45 BC, making it over 2000 years old. Richard McClintock, a Latin.",
    icon: "/assets/icon/barIcon.svg",
    iconAlt: "Bar icon",
  },
];

function useIsTouch() {
  const [isTouch, setIsTouch] = useState(false);

  useEffect(() => {
    const mql = window.matchMedia("(max-width: 767px)");

    const handleChange = (e: MediaQueryListEvent) => {
      setIsTouch(e.matches);
    };
    setIsTouch(mql.matches);
    mql.addEventListener("change", handleChange);
    return () => mql.removeEventListener("change", handleChange);
  }, []);
  return isTouch;
}

function WelcomeHover({
  src,
  alt,
  title,
  text,
  icon,
  iconAlt,
}: {
  src: string;
  alt: string;
  title: string;
  text: string;
  icon: string;
  iconAlt: string;
}) {
  const isTouch = useIsTouch();
  const [inView, setInView] = useState(false);
  const titleId = useId();

  return (
    <motion.article
      tabIndex={0}
      aria-labelledby={titleId}
      className="group relative overflow-hidden"
      initial="rest"
      whileHover="hover"
      whileFocus="hover"
      onViewportEnter={() => setInView(true)}
      onViewportLeave={() => setInView(false)}
      viewport={{ amount: 0.6 }}
      animate={isTouch && inView ? "scroll" : "rest"}
    >
      <Image src={src} width={458} height={573} alt={alt} />

      <motion.div
        className="absolute inset-0 bg-background z-0"
        variants={{
          rest: { opacity: 0 },
          hover: { opacity: 1 },
          scroll: { opacity: 1 },
        }}
        transition={{ duration: 0.4 }}
      />

      <motion.span
        className="absolute inset-0 border-accent1 border-y-2 z-10"
        variants={{
          rest: { opacity: 0 },
          hover: { opacity: 1 },
          scroll: { opacity: 1 },
        }}
        transition={{ duration: 0.8 }}
      >
        <motion.span
          aria-hidden
          className="absolute left-0 top-0 aspect-square h-8 md:h-14 bg-accent1 [clip-path:polygon(0_0,100%_0,0_100%)]"
          variants={{
            rest: { opacity: 0, x: -16, y: -16 },
            hover: { opacity: 1, x: 0, y: 0 },
            scroll: { opacity: 1, x: 0, y: 0 },
          }}
          transition={{ duration: 0.4, ease: "easeOut" }}
        />
        <motion.span
          aria-hidden
          className="absolute bottom-0 right-0 aspect-square h-8 md:h-14 bg-accent1 [clip-path:polygon(0_100%,100%_0,100%_100%)]"
          variants={{
            rest: { opacity: 0 },
            hover: { opacity: 1 },
            scroll: { opacity: 1 },
          }}
          transition={{ duration: 0.4, ease: "easeOut" }}
        />
      </motion.span>

      <motion.div
        className="absolute inset-0 flex flex-col items-center justify-center z-20 "
        variants={{
          rest: { opacity: 0 },
          hover: { opacity: 1, scale: 1.1 },
          scroll: { opacity: 1 },
        }}
        transition={{ duration: 0.5, ease: "easeIn" }}
      >
        <Image
          src={icon}
          width={200}
          height={250}
          alt={iconAlt}
          className="shrink-0 border-2 border-accent1 rounded-xs aspect-square size-14 mb-5 text-accent1 py-4"
        />

        <p
          className="text-center font-medium uppercase text-base md:text-lg"
          id={titleId}
        >
          {title}
        </p>

        <motion.p
          className="text-center text-sm md:text-base max-w-64 mt-6 text-pretty"
          variants={{
            rest: { x: 100 },
            hover: { x: 0 },
            scroll: { x: 0 },
          }}
          transition={{ duration: 0.8, ease: "easeOut" }}
        >
          {text}
        </motion.p>
      </motion.div>
    </motion.article>
  );
}

function WelcomeCard() {
  return (
    <SectionGeneral title="Welcome to Night Club">
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 place-items-center mx-auto">
        {images.map((img) => (
          <WelcomeHover
            key={img.src}
            src={img.src}
            alt={img.alt}
            title={img.title}
            text={img.text}
            icon={img.icon}
            iconAlt={img.iconAlt}
          />
        ))}
      </div>
    </SectionGeneral>
  );
}

export default WelcomeCard;
