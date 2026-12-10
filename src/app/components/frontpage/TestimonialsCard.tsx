"use client";
// Utils

// Next
import Image from "next/image";
import { FaXTwitter, FaFacebookF, FaInstagram } from "react-icons/fa6";
import { useState } from "react";
import { button } from "motion/react-client";

// Components

const MAX_CHARS = 250;

const TestimonialsCard = ({ w, h, src, alt, personName, content }) => {
  const [isExpanded, setIsExpanded] = useState(false);
  const isLong = content.length > MAX_CHARS;
  const cut = content.lastIndexOf(" ", MAX_CHARS);
  const visible =
    !isLong || isExpanded
      ? content
      : content.slice(0, cut > 0 ? cut : MAX_CHARS) + "...";
  return (
    <>
      <div className="flex flex-col items-center pt-12 pb-6 md:py-16">
        <Image width={w} height={h} src={src} alt={alt} className=""></Image>
        <h3 className="py-8">{personName}</h3>
        <p className="text-sm md:text-base max-w-3xl mt-0 text-subtle-text">
          {visible}{" "}
          {isLong && (
            <span>
              <button
                onClick={() => setIsExpanded(!isExpanded)}
                aria-expanded={isExpanded}
                className="text-text underline cursor-pointer hover:text-accent1"
              >
                {isExpanded ? "Read less" : "Read more"}
              </button>
            </span>
          )}
        </p>

        <div className="flex gap-6 justify-center mt-8 mb-2">
          <FaFacebookF className="border-solid border-2 border-text size-10 p-2" />
          <FaXTwitter className="border-solid border-2 border-text size-10 p-2" />
          <FaInstagram className="border-solid border-2 border-text size-10 p-2" />
        </div>
      </div>
    </>
  );
};

export default TestimonialsCard;
