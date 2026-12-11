"use client";

import { motion, AnimatePresence } from "motion/react";
import { useState, useRef, useEffect } from "react";
import Image from "next/image";

import { Corners } from "../general/Corners";
import Button from "../general/Button";
import ArrowButton from "../general/ArrowButton";

type ImageData = {
  src: string;
  alt: string;
  title: string;
  text: string;
  width: number;
  height: number;
};

type Props = {
  images: ImageData[];
  index: number;
  className?: string;
};

function GalleryMotion({ images, index, className = "" }: Props) {
  const [isOpen, setIsOpen] = useState(false);
  const [activeImage, setActiveImage] = useState(0);

  const dialogRef = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    if (isOpen && !dialog.open) {
      dialog.showModal();
    } else if (!isOpen && dialog.open) {
      dialog.close();
    }
  }, [isOpen]);

  const thumb = images[index];
  const current = images[activeImage];

  // AI har hjulpet med % beregningen.

  const goToNextImage = () => {
    setActiveImage((i) => (i + 1) % images.length);
  };

  const goToPreviousImage = () => {
    setActiveImage((i) => (i - 1 + images.length) % images.length);
  };

  const open = () => {
    setActiveImage(index);
    setIsOpen(true);
  };

  return (
    <>
      <motion.button
        className={`focus:outline-0 group relative overflow-hidden ${className}`}
        initial="rest"
        whileHover="hover"
        whileFocus="hover"
        onClick={open}
        aria-haspopup="dialog"
      >
        <motion.div
          className="h-full"
          initial={{ x: -120, opacity: 0 }}
          whileInView={{ x: 0, opacity: 1 }}
          transition={{
            ease: "easeOut",
            duration: 0.8,
          }}
        >
          <Image
            src={thumb.src}
            alt={thumb.alt}
            width={thumb.width}
            height={thumb.height}
            sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
            quality={70}
            className="h-full w-full object-cover"
          />
        </motion.div>
        <motion.span
          className="cursor-pointer absolute inset-0 border-accent1 border-y-2 z-10"
          variants={{ rest: { opacity: 0 }, hover: { opacity: 1 } }}
          transition={{ duration: 0 }}
        >
          <Corners />
        </motion.span>
      </motion.button>

      {/* AI har hjulpet med implementeringen af dialog-elementet
    til lightbox-funktionen. Koden er efterfølgende tilpasset projektet. */}
      <dialog
        ref={dialogRef}
        aria-label="Gallery image viewer"
        className="fixed inset-0 m-auto h-full w-full max-h-none max-w-none bg-transparent p-5 text-white backdrop:bg-black/90"

        onClose={() => setIsOpen(false)}
        onCancel={(e) => {
          e.preventDefault();
          setIsOpen(false);
        }}

        onClick={(e) => {
          if (e.target === dialogRef.current) {
            setIsOpen(false);
          }
        }}
      >
        <AnimatePresence>
          {isOpen && (
            <motion.div
              className="flex min-h-full items-center justify-center md:gap-3"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
            >
              <motion.div
                initial={{ scale: 0.9 }}
                animate={{ scale: 1 }}
                exit={{ scale: 0.9 }}
                transition={{ duration: 0.3 }}
                className="relative mx-0 md:mx-20 max-w-3xl flex-1 flex-col max-h-full bg-black"
                onClick={(e) => e.stopPropagation()}
              >
                <div className="relative aspect-5/3">
                  <Image
                    key={current.src}
                    src={current.src}
                    alt={current.alt}
                    fill
                    sizes="(min-width: 768px) 48rem, 100vw"
                    className="object-cover"
                  />
                  <button
                    type="button"
                    aria-label="Close image"
                    className="absolute z-30 p-3 sm:p-5 cursor-pointer hover:text-accent1 focus:outline-none focus-visible:text-accent1
                    top-0 right-0"
                    onClick={() => setIsOpen(false)}
                  >
                    <svg
                      xmlns="http://www.w3.org/2000/svg"
                      viewBox="0 0 24 24"
                      aria-hidden="true"
                      fill="none"
                      className="size-4 lg:size-6"
                    >
                      <path
                        d="M16.5491 12L23.372 5.17705C24.2093 4.33977 24.2093 2.98227 23.372 2.14432L21.8557 0.627955C21.0184 -0.209318 19.6609 -0.209318 18.823 0.627955L12 7.45091L5.17705 0.627955C4.33977 -0.209318 2.98227 -0.209318 2.14432 0.627955L0.627955 2.14432C-0.209318 2.98159 -0.209318 4.33909 0.627955 5.17705L7.45091 12L0.627955 18.823C-0.209318 19.6602 -0.209318 21.0177 0.627955 21.8557L2.14432 23.372C2.98159 24.2093 4.33977 24.2093 5.17705 23.372L12 16.5491L18.823 23.372C19.6602 24.2093 21.0184 24.2093 21.8557 23.372L23.372 21.8557C24.2093 21.0184 24.2093 19.6609 23.372 18.823L16.5491 12Z"
                        fill="currentColor"
                      />
                    </svg>
                  </button>
                  <ArrowButton
                    className="absolute left-2 top-1/2 z-20 -translate-y-1/2 md:left-auto md:right-full md:mr-6 lg:mr-20 md:bg-transparent"
                    variant="left"
                    onClick={goToPreviousImage}
                  />
                  <ArrowButton
                    className="absolute right-2 top-1/2 z-20 -translate-y-1/2 md:right-auto md:left-full md:ml-6 lg:ml-10 md:bg-transparent"
                    variant="right"
                    onClick={goToNextImage}
                  />

                  <span className="absolute inset-0 border-accent1 border-b z-10 pointer-events-none" />
                  <div className="absolute aspect-square h-12 bottom-0 right-0 [clip-path:polygon(0_100%,100%_0,100%_100%)] bg-accent1" />
                </div>

                <div
                  className="flex flex-col gap-3 bg-black p-5"
                  aria-live="polite"
                >
                  <p className="font-bold uppercase">{current.title}</p>
                  <p className="opacity-70 mt-2">{current.text}</p>

                  <div className="self-end my-3">
                    <Button
                      type="button"
                      variant="primary"
                      aria-disabled="true"
                    >
                      Read more
                    </Button>
                  </div>
                </div>
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>
      </dialog>
    </>
  );
}

export default GalleryMotion;
