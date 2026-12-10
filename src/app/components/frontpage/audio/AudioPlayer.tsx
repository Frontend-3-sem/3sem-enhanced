"use client";
import { useRef, useState, useEffect } from "react";
import {
  FaRegCirclePause,
  FaRegCirclePlay,
  FaForwardFast,
  FaBackwardFast,
  FaShuffle,
  FaCaretLeft,
  FaCaretRight,
  FaVolumeHigh,
  FaVolumeXmark,
} from "react-icons/fa6";
import formatPlayTime from "@/app/utils/formatPlayTime";
import { Slider } from "@/components/ui/slider";
import Image from "next/image";
import SectionGeneral from "../../general/SectionGeneral";
import * as motion from "motion/react-client";
import ArrowButton from "../../general/ArrowButton";

// Songs
const songs = [
  {
    title: "Euphoria",
    audio: "/assets/media/euphoria.mp3",
    image: "/assets/content-img/cover1.jpg",
  },
  {
    title: "Black Box Funky",
    audio: "/assets/media/black-box-funky.mp3",
    image: "/assets/content-img/cover2.jpg",
  },
  {
    title: "Fashion Red Tape",
    audio: "/assets/media/fashion-red-tape.mp3",
    image: "/assets/content-img/cover5.jpg",
  },
  {
    title: "Club Music",
    audio: "/assets/media/sub_clair-club-music-624240.mp3",
    image: "/assets/content-img/cover4.jpg",
  },
  {
    title: "Party Music",
    audio: "/assets/media/monume-club-party-dance-music-629788.mp3",
    image: "/assets/content-img/cover6.jpg",
  },
  {
    title: "Speed Garage",
    audio: "/assets/media/alex-morgan-speed-garage-601092.mp3",
    image: "/assets/content-img/cover7.jpg",
  },
];
function useIsSmallScreen() {
  const [isSmallScreen, setIsSmallScreen] = useState(false);

  useEffect(() => {
    const mql = window.matchMedia("(max-width: 767px)");

    const handleChange = (e: MediaQueryListEvent) => {
      setIsSmallScreen(e.matches);
    };
    setIsSmallScreen(mql.matches);
    mql.addEventListener("change", handleChange);
    return () => mql.removeEventListener("change", handleChange);
  }, []);
  return isSmallScreen;
}

const AudioPlayer = () => {
  // AI brugt som sparringspartner og tutor i udvikling og forståelse af musikafspiller
  // useRef & useEffect
  const audioRef = useRef<HTMLAudioElement>(null);
  useEffect(() => {
    audioRef.current?.load();
  }, []);

  //   States
  const [isPlaying, setIsPlaying] = useState(false);
  const [playedTime, setPlayedTime] = useState(0);
  const [songDuration, setSongDuration] = useState(0);
  const [volume, setVolume] = useState(1);
  const [activeSong, setActiveSong] = useState(0);
  const [startIndex, setStartIndex] = useState(0);
  const VISIBLE_SONGS_DESK = 5;
  const VISIBLE_SONGS_MOBILE = 1;
  const isSmallScreen = useIsSmallScreen();
  const VISIBLE_SONGS = isSmallScreen
    ? VISIBLE_SONGS_MOBILE
    : VISIBLE_SONGS_DESK;
  const maxStartIndex = songs.length - VISIBLE_SONGS;
  useEffect(() => {
    setStartIndex(0);
  }, [isSmallScreen]);

  const handlePlay = () => {
    if (audioRef.current.paused) {
      audioRef.current.play();
      setIsPlaying(true);
    } else {
      audioRef.current.pause();
      setIsPlaying(false);
    }
  };

  const handleTimeChange = () => {
    setPlayedTime(audioRef.current.currentTime);
  };

  const handleSongDuration = () => {
    setSongDuration(audioRef.current.duration);
  };

  const handleSeek = (value: number[]) => {
    if (!audioRef.current) return;

    audioRef.current.currentTime = value[0];
  };

  const handleVolume = (value: number[]) => {
    if (!audioRef.current) return;
    setVolume(value[0]);
    audioRef.current.volume = value[0];
  };

  const handleEnd = () => {
    setIsPlaying(false);
  };

  const handleNextSong = () => {
    setIsPlaying(false);
    if (activeSong !== songs.length - 1) {
      setActiveSong(activeSong + 1);
    } else {
      setActiveSong(0);
    }
  };

  const handlePreviousSong = () => {
    setIsPlaying(false);
    if (activeSong !== 0) {
      setActiveSong(activeSong - 1);
    } else {
      setActiveSong(songs.length - 1);
    }
  };

  const handleShuffle = () => {
    setIsPlaying(false);
    let newSong = activeSong;
    while (newSong === activeSong) {
      newSong = Math.floor(Math.random() * songs.length);
    }
    setActiveSong(newSong);
  };

  const handleImageClick = (index: number) => {
    if (activeSong === index) {
      handlePlay();
    } else {
      setActiveSong(index);
      audioRef.current.autoplay = true;
      setIsPlaying(true);
    }
  };

  const handleCarouselLeft = () => {
    if (startIndex > 0) {
      setStartIndex(startIndex - 1);
    }
  };
  const handleCarouselRight = () => {
    if (startIndex < maxStartIndex) {
      setStartIndex(startIndex + 1);
    }
  };

  const handleMute = () => {
    if (volume > 0) {
      setVolume(0);
      audioRef.current.volume = 0;
    } else {
      setVolume(1);
      audioRef.current.volume = 1;
    }
  };

  const isDisabledLeft = startIndex === 0;
  const isDisabledRight = startIndex >= maxStartIndex;
  const animations = {
    rest: {},
    hover: {},
  };
  return (
    <>
      <SectionGeneral
        title="Night Club Track"
        className="bg-background page-grid"
      >
        <audio
          ref={audioRef}
          onTimeUpdate={handleTimeChange}
          onLoadedMetadata={handleSongDuration}
          onEnded={handleEnd}
          src={songs[activeSong].audio}
        ></audio>
        <div className="flex w-full">
          <Image
            width={200}
            height={200}
            src={songs[activeSong].image}
            alt={`${songs[activeSong].title} song cover`}
            className="w-1/4 h-auto hidden md:block"
          />
          <div className="w-full px-8 flex flex-col justify-center">
            <h3 aria-live="polite" className="self-center md:self-start">
              {songs[activeSong].title}
            </h3>
            <Slider
              thumbLabel="Song position"
              valueText={`${formatPlayTime(playedTime)} of ${formatPlayTime(songDuration)}`}
              onValueChange={handleSeek}
              value={[playedTime]}
              max={songDuration}
              className="w-full mt-12 md:mt-16"
            />
            <div className="flex md:flex-row flex-col justify-between items-center md:mt-8 my-6 md:mb-0">
              <div className="flex w-fit items-center">
                <p>{formatPlayTime(playedTime)}</p>
                <span className="mt-0 px-1">/</span>
                <p>{formatPlayTime(songDuration)}</p>
              </div>

              <div className="flex items-center justify-between gap-6 md:gap-4 my-6 md:my-0">
                <button
                  aria-label="Previous song"
                  className="focus:text-accent1 focus:scale-125 transition-[color,scale] duration-200 focus:outline-0"
                  onClick={handlePreviousSong}
                >
                  <FaBackwardFast className="size-5 md:size-4 hover:cursor-pointer hover:text-accent1" />
                </button>
                <button
                  aria-label={isPlaying ? "Pause" : "Play"}
                  onClick={handlePlay}
                  className="focus:text-accent1 focus:scale-125 transition-[color,scale] duration-200 focus:outline-0"
                >
                  {isPlaying ? (
                    <FaRegCirclePause className="size-10 hover:cursor-pointer hover:text-accent1" />
                  ) : (
                    <FaRegCirclePlay className="size-10 hover:cursor-pointer hover:text-accent1" />
                  )}
                </button>
                <button
                  aria-label="Next song"
                  className="focus:text-accent1 focus:scale-125 transition-[color,scale] duration-200 focus:outline-0"
                  onClick={handleNextSong}
                >
                  <FaForwardFast className="size-5 md:size-4 hover:cursor-pointer hover:text-accent1" />
                </button>
                <button
                  aria-label="Shuffle"
                  className="focus:text-accent1 focus:scale-125 transition-[color,scale] duration-200 focus:outline-0"
                  onClick={handleShuffle}
                >
                  <FaShuffle className="size-5 md:size-4 hover:cursor-pointer hover:text-accent1" />
                </button>
              </div>
              <div className="flex w-3/4 md:w-1/5 items-center gap-4">
                <button
                  aria-label={volume > 0 ? "Mute" : "Unmute"}
                  className="focus:text-accent1 focus:scale-125 transition-[color,scale] duration-200 focus:outline-0"
                  onClick={handleMute}
                >
                  {volume > 0 ? (
                    <FaVolumeHigh className="size-6 hover:cursor-pointer hover:text-accent1" />
                  ) : (
                    <FaVolumeXmark className="size-6 hover:cursor-pointer hover:text-accent1" />
                  )}
                </button>
                <Slider
                  thumbLabel="Volume"
                  valueText={`${Math.round(volume * 100)} %`}
                  onValueChange={handleVolume}
                  value={[volume]}
                  max={1}
                  step={0.1}
                  className="w-full"
                />
              </div>
            </div>
          </div>
        </div>
        <div className="flex flex-col w-full justify-between mt-0 md:grid md:grid-cols-subgrid full-bleed">
          <div className="hidden md:flex justify-end md:mr-4 items-center col-start-1">
            <ArrowButton
              onClick={handleCarouselLeft}
              disabled={isDisabledLeft}
              variant="left"
              className={` ${isDisabledLeft ? "opacity-25 cursor-default hover:text-text hover:border-text" : "cursor-pointer hover:text-accent1"}`}
            />
          </div>

          <div className="flex px-6 md:px-0 md:w-full md:col-start-2 justify-center">
            {songs
              .slice(startIndex, startIndex + VISIBLE_SONGS)
              .map((song, index) => {
                return (
                  <motion.button
                    key={song.title}
                    aria-label={`Play ${song.title}`}
                    aria-pressed={index + startIndex === activeSong}
                    onClick={() => handleImageClick(index + startIndex)}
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
                      src={song.image}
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
                          : songs[activeSong].title === song.title &&
                              !isSmallScreen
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
                              rest: { y: "35%" },
                            }
                          : songs[activeSong].title === song.title &&
                              !isSmallScreen
                            ? { rest: { y: "35%" }, hover: { y: "35%" } }
                            : { rest: { y: "-50%" }, hover: { y: "35%" } }
                      }
                      transition={{ duration: 0.4 }}
                    >
                      {isPlaying && songs[activeSong].title === song.title ? (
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
                          : songs[activeSong].title === song.title &&
                              !isSmallScreen
                            ? { rest: { y: 0 }, hover: { y: 0 } }
                            : { rest: { y: "100%" }, hover: { y: 0 } }
                      }
                      transition={{ duration: 0.4 }}
                    >
                      <p>{song.title}</p>
                    </motion.div>
                    <motion.span
                      className="absolute left-0 top-0 [clip-path:polygon(0%_0%,100%_0%,0%_100%)] bg-accent1 h-16 aspect-square"
                      variants={
                        isSmallScreen
                          ? { rest: { y: 0 } }
                          : songs[activeSong].title === song.title &&
                              !isSmallScreen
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
                          : songs[activeSong].title === song.title &&
                              !isSmallScreen
                            ? { rest: { y: "40%" }, hover: { y: "40%" } }
                            : { rest: { y: "130%" }, hover: { y: "40%" } }
                      }
                      transition={{ duration: 0.4 }}
                    ></motion.span>
                  </motion.button>
                );
              })}
          </div>
          <div className="flex gap-6 justify-center md:justify-start md:ml-4 md:gap-0 col-start-3">
            <div className="md:hidden flex flex-col items-center">
              <ArrowButton
                onClick={handleCarouselLeft}
                disabled={isDisabledLeft}
                variant="left"
                className={`self-center ${isDisabledLeft ? "opacity-25 cursor-default hover:text-text hover:border-text" : "cursor-pointer hover:text-accent1"}`}
              />
            </div>
            <ArrowButton
              onClick={handleCarouselRight}
              disabled={isDisabledRight}
              variant="right"
              className={`self-center ${isDisabledRight ? "opacity-25 cursor-default hover:text-text hover:border-text" : "cursor-pointer hover:text-accent1"}`}
            />
          </div>
        </div>
      </SectionGeneral>
    </>
  );
};

export default AudioPlayer;
