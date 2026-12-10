"use client";
// Next / React
import Image from "next/image";
import { useState } from "react";
import { useEffect } from "react";
import { motion } from "motion/react";

// Components
import Button from "../general/Button";
const MotionImage = motion.create(Image);

function useIsTouchDevice() {
  const [isTouchDevice, setIsTouchDevice] = useState(false);

  useEffect(() => {
    const mql = window.matchMedia("(max-width: 767px)");

    const handleChange = (e: MediaQueryListEvent) => {
      setIsTouchDevice(e.matches);
    };
    setIsTouchDevice(mql.matches);
    mql.addEventListener("change", handleChange);
    return () => mql.removeEventListener("change", handleChange);
  }, []);
  return isTouchDevice;
}

const FeaturedCard = ({
  slug,
  w,
  h,
  src,
  alt,
  title,
  date,
  open,
  excerpt,
  location,
  id,
}) => {
  const animations = {
    rest: {},
    hover: {},
  };
  const isTouchDevice = useIsTouchDevice();
  const [isFocused, setIsFocused] = useState(false);
  const [inView, setInView] = useState(false);
  return (
    <>
      <motion.article
        variants={animations}
        initial="rest"
        animate={(isTouchDevice && inView) || isFocused ? "hover" : "rest"}
        whileHover="hover"
        onViewportEnter={() => setInView(true)}
        onViewportLeave={() => setInView(false)}
        viewport={{ amount: 0.6 }}
        onFocus={() => setIsFocused(true)}
        onBlur={(e) => {
          if (!e.currentTarget.contains(e.relatedTarget)) {
            setIsFocused(false);
          }
        }}
        transition={{ duration: 0.4 }}
        className="stackcontainer w-full overflow-clip"
      >
        <MotionImage
          width={w}
          height={h}
          src={src}
          alt={alt}
          className="stackitem w-full overflow-hidden"
          variants={{
            rest: { scale: "100%" },
            hover: { scale: "103%" },
          }}
          transition={{ duration: 0.4 }}
        ></MotionImage>
        <motion.div
          className="stackitem w-full h-full relative"
          variants={{
            rest: {},
            hover: { background: "#00000080" },
          }}
          transition={{ duration: 0.4 }}
        >
          <motion.div
            className="w-full flex justify-center stackitem"
            variants={
              isTouchDevice
                ? {
                    rest: { y: "-100%" },
                    hover: { y: "100%" },
                  }
                : { rest: { y: "-100%" }, hover: { y: "250%" } }
            }
            transition={{ duration: 0.2, delay: 0.3 }}
          >
            <Button
              href={`/booking?eventId=${id}&event=${slug}`}
              aria-label={`Book now for ${title}`}
              variant="gradient"
              className="absolute block"
            >
              Book now
            </Button>
          </motion.div>
          <motion.div
            className="stackitem absolute bottom-0 left-0 w-full origin-bottom h-fit md:p-6 md:pr-7 pr-6 p-4 pb-12 md:pb-20 bg-background/80"
            variants={{
              rest: { y: "100%" },
              hover: { y: 0 },
            }}
            transition={{ duration: 0.4 }}
          >
            <p className="font-medium uppercase text-base md:text-lg mb-3">
              {location}
            </p>
            <p className="text-sm md:text-base">{excerpt}</p>
          </motion.div>
          <motion.span
            className="absolute left-0 top-0 [clip-path:polygon(0%_0%,100%_0%,0%_100%)] bg-accent1 h-16 aspect-square"
            variants={{
              rest: { y: "-100%" },
              hover: { y: 0 },
            }}
            transition={{ duration: 0.4 }}
          ></motion.span>
          <motion.span
            className="absolute right-0 bottom-5 [clip-path:polygon(0%_100%,100%_0%,100%_100%)] bg-accent1 h-16 aspect-square origin-bottom"
            variants={{
              rest: { y: "100%" },
              hover: { y: 0 },
            }}
            transition={{ duration: 0.4 }}
          ></motion.span>
        </motion.div>
        <div className="z-10 flex justify-between bg-accent1 py-3 px-3 md:px-6 stackitem h-fit self-end">
          <h3 className="text-sm md:text-lg normal-case">{title}</h3>
          <p className="mt-0 text-sm md:text-lg">
            {date} · {open}
          </p>
        </div>
      </motion.article>
    </>
  );
};

export default FeaturedCard;
