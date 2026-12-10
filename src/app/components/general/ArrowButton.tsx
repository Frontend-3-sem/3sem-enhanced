"use client";
// Next / React
import { FaCaretLeft, FaCaretRight } from "react-icons/fa6";
import Link from "next/link";

const ArrowButton = ({
  variant = "left",
  className = "",
  onClick = () => {},
  disabled = undefined,
  href = "",
}) => {
  const variants = {
    left: {
      element: (
        <button
          className={`focus:outline-0 group h-fit ${className}`}
          disabled={disabled}
          onClick={onClick}
          aria-label="Previous"
        >
          <FaCaretLeft
            className={`group-focus:text-accent1 group-focus:border-accent1 border-solid border-2 border-text p-1 size-7 md:size-10 md:p-2 hover:text-accent1 hover:border-accent1 ${className} ${disabled ? "" : "group-hover:cursor-pointer"}`}
          />
        </button>
      ),
    },
    right: {
      element: (
        <button
          className={`focus:outline-0 group h-fit ${className}`}
          disabled={disabled}
          onClick={onClick}
          aria-label="Next"
        >
          <FaCaretRight
            className={`group-focus:text-accent1 group-focus:border-accent1 border-solid border-2 border-text p-1 size-7 md:size-10 md:p-2 hover:text-accent1 hover:border-accent1 ${className} ${disabled ? "" : "group-hover:cursor-pointer"}`}
          />
        </button>
      ),
    },
    leftLink: {
      element: (
        <Link
          href={href}
          className="focus:outline-0 group h-fit"
          onClick={onClick}
          aria-label="Previous"
        >
          <FaCaretLeft
            className={`group-focus:text-accent1 group-focus:border-accent1 border-solid border-2 border-text size-10 p-2 hover:text-accent1 hover:border-accent1 hover:cursor-pointer ${className}`}
          />
        </Link>
      ),
    },
    rightLink: {
      element: (
        <Link
          href={href}
          className="focus:outline-0 group h-fit"
          onClick={onClick}
          aria-label="Next"
        >
          <FaCaretRight
            className={`group-focus:text-accent1 group-focus:border-accent1 border-solid border-2 border-text size-10 p-2 hover:text-accent1 hover:border-accent1 hover:cursor-pointer ${className}`}
          />
        </Link>
      ),
    },
  };
  const dir = variants[variant];
  return <>{dir.element}</>;
};

export default ArrowButton;
