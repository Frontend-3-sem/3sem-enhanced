// Utils

// Next
import Image from "next/image";
import { motion } from "motion/react";

// Components

const LogoXL = () => {
  const sizes = "w-70 sm:w-90 md:w-115 lg:w-140 xl:w-170 2xl:w-190";
  return (
    <>
      <div className="flex flex-col items-center mx-auto">
        <div style={{ perspective: 900 }}>
          <motion.h1
            initial={{ opacity: 0, rotateX: 80 }}
            animate={{
              opacity: [0, 0.1, 1],
              rotateX: 0,
            }}
            transition={{
              duration: 1.6,
              delay: 0.5,
              ease: "easeInOut",
            }}
          >
            <Image
              width={500}
              height={500}
              src="/nightclub_logo.svg"
              alt="Nightclub"
              loading="eager"
              className={`h-auto ${sizes}`}
            />
          </motion.h1>
        </div>
        <motion.div
          initial={{ opacity: 0, y: -30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 2, ease: "easeOut" }}
          className="flex flex-col items-center"
        >
          <Image
            width={500}
            height={500}
            src="/tagline.svg"
            alt="Have a good time"
            loading="eager"
            className={`h-auto mt-3 ${sizes}`}
          />
          <Image
            width={500}
            height={500}
            src="/assets/bottom_line.png"
            alt=""
            loading="eager"
            className={`h-auto mt-2 ${sizes}`}
          />
        </motion.div>
      </div>
    </>
  );
};

export default LogoXL;
