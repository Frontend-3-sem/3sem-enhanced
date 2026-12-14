import { FaRegCirclePause, FaRegCirclePlay } from "react-icons/fa6";
import Image from "next/image";
import * as motion from "motion/react-client";
import { Song } from "@/app/utils/types";

type SingleSongProps = {
  title: string;
  image: string;
  activeSong: number;
  handleImageClick: (index: number) => void;
  isSmallScreen: boolean;
  songs: Song[];
  isPlaying: boolean;
  songIndex: number;
};

const SingleSong = ({
  title,
  image,
  activeSong,
  handleImageClick,
  isSmallScreen,
  songs,
  isPlaying,
  songIndex,
}: SingleSongProps) => {
  const animations = {
    rest: {},
    hover: {},
  };
  return (
    <>
      <motion.button
        aria-label={`Play ${title}`}
        onClick={() => handleImageClick(songIndex)}
        className="md:w-1/5 w-full stackcontainer overflow-hidden relative focus:outline-0"
        variants={animations}
        initial="rest"
        animate="rest"
        whileHover="hover"
        whileFocus="hover"
        transition={{
          duration: 0.4,
        }}
      >
        <Image
          width={200}
          height={200}
          src={image}
          alt=""
          className="w-full h-auto stackitem"
        />
        <motion.span
          className="absolute left-0 top-0 h-full w-full"
          variants={
            isSmallScreen
              ? {
                  rest: { backgroundColor: "#00000000" },
                  hover: { backgroundColor: "#00000000" },
                }
              : songs[activeSong].title === title && !isSmallScreen
                ? {
                    rest: { backgroundColor: "#00000000" },
                    hover: { backgroundColor: "#00000000" },
                  }
                : {
                    rest: { backgroundColor: "#00000000" },
                    hover: { backgroundColor: "#00000099" },
                  }
          }
          transition={{ duration: 0.4 }}
        ></motion.span>

        <motion.div
          className=" flex justify-center stackitem cursor-pointer"
          variants={
            isSmallScreen
              ? {
                  rest: { y: "45%" },
                }
              : songs[activeSong].title === title && !isSmallScreen
                ? { rest: { y: "35%" }, hover: { y: "35%" } }
                : { rest: { y: "-50%" }, hover: { y: "35%" } }
          }
          transition={{ duration: 0.4 }}
        >
          {isPlaying && songs[activeSong].title === title ? (
            <FaRegCirclePause className="absolute size-15 md:size-10 text-accent1 hover:text-text" />
          ) : (
            <FaRegCirclePlay className="absolute size-15 md:size-10 text-accent1 hover:text-text" />
          )}
        </motion.div>

        <motion.div
          className="stackitem w-full absolute bottom-0 left-0 origin-bottom h-fit p-4 md:p-6 md:pb-10 bg-background"
          variants={
            isSmallScreen
              ? {
                  rest: { y: 0 },
                }
              : songs[activeSong].title === title && !isSmallScreen
                ? { rest: { y: 0 }, hover: { y: 0 } }
                : { rest: { y: "100%" }, hover: { y: 0 } }
          }
          transition={{ duration: 0.4 }}
        >
          <p>{title}</p>
        </motion.div>
        <motion.span
          className="absolute left-0 top-0 [clip-path:polygon(0%_0%,100%_0%,0%_100%)] bg-accent1 h-16 aspect-square"
          variants={
            isSmallScreen
              ? { rest: { y: 0 } }
              : songs[activeSong].title === title && !isSmallScreen
                ? { rest: { y: 0 }, hover: { y: 0 } }
                : { rest: { y: "-100%" }, hover: { y: 0 } }
          }
          transition={{ duration: 0.4 }}
        ></motion.span>
        <motion.span
          className="absolute right-0 bottom-5 [clip-path:polygon(0%_100%,100%_0%,100%_100%)] bg-accent1 h-16 aspect-square origin-bottom"
          variants={
            isSmallScreen
              ? { rest: { y: "40%" } }
              : songs[activeSong].title === title && !isSmallScreen
                ? { rest: { y: "40%" }, hover: { y: "40%" } }
                : { rest: { y: "130%" }, hover: { y: "40%" } }
          }
          transition={{ duration: 0.4 }}
        ></motion.span>
      </motion.button>
    </>
  );
};

export default SingleSong;
