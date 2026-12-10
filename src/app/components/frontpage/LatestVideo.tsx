"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "motion/react";

import ArrowButton from "../general/ArrowButton";

const videos = [
  {
    src: "/assets/media/video-crowd.mp4",
    label: "Crowd dancing on the dance floor",
    poster: "/assets/content-img/video_poster.jpg",
  },
  {
    src: "/assets/media/video-dj-crowd-2.mp4",
    label:
      "DJ playing for a big crowd while colorful strobe lights are blinking.",
    poster: "/assets/content-img/blog_full1.jpg",
  },
  {
    src: "/assets/media/video-dj-crowd1.mp4",
    label: "DJ playing for a crowd. Occasional close ups of guests or dj.",
    poster: "/assets/content-img/blog_full2.jpg",
  },
];

function LatestVideo() {
  const [index, setIndex] = useState(0);

  const next = () => setIndex((i) => (i + 1) % videos.length);
  const prev = () => setIndex((i) => (i - 1 + videos.length) % videos.length);

  return (
    <>
      <section className="page-grid py-12 lg:py-24 px-2 md:px-0">
        <div className="w-fit justify-self-center items-center flex flex-col mb-16">
          <h2>Latest Video</h2>
          <span className="bg-linear-(--gradient-line) h-0.5 w-40 md:w-50 lg:w-60 mt-8"></span>
        </div>

        <div className="full-bleed mb-10 grid grid-cols-subgrid">
          <div className="relative col-start-2 row-start-1 mb-5">
            <AnimatePresence mode="wait">
              <motion.video
                key={videos[index].src}
                src={videos[index].src}
                preload="none"
                playsInline
                poster={videos[index].poster}
                controls
                initial={{ opacity: 0, x: 50 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -50 }}
                transition={{ duration: 0.3 }}
                className="block md:aspect-800/304 lg:aspect-1200/608 aspect-600/490 object-cover w-full"
              />
            </AnimatePresence>
            <span className="pointer-events-none absolute left-0 top-0 aspect-square h-16 [clip-path:polygon(0_0,100%_0,0_100%)] bg-accent1" />
            <span className="pointer-events-none absolute bottom-0 right-0 aspect-square h-16 [clip-path:polygon(0_100%,100%_0,100%_100%)] bg-accent1" />
          </div>
          <div className="col-start-2 row-start-2 flex justify-center gap-5 md:contents">
            <ArrowButton
              onClick={prev}
              variant="left"
              className="self-center md:mr-4 z-20 bg-black/50 col-start-1 justify-self-end"
            />
            <ArrowButton
              onClick={next}
              variant="right"
              className="self-center md:ml-4 z-20 bg-black/50 col-start-3"
            />
          </div>

          <p aria-live="polite" className="sr-only">
            Video {index + 1} of {videos.length}: {videos[index].label}
          </p>
        </div>
      </section>
    </>
  );
}

export default LatestVideo;
