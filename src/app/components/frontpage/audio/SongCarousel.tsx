import { useState, useEffect } from "react";
import ArrowButton from "../../general/ArrowButton";
import SingleSong from "./SingleSong";
import { Song } from "@/app/utils/types";

type SongCarouselProps = {
  activeSong: number;
  handleImageClick: (index: number) => void;
  songs: Song[];
  isPlaying: boolean;
};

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
const SongCarousel = ({
  activeSong,
  handleImageClick,
  songs,
  isPlaying,
}: SongCarouselProps) => {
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
  const isDisabledLeft = startIndex === 0;
  const isDisabledRight = startIndex >= maxStartIndex;
  return (
    <>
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
              const songIndex = startIndex + index;
              return (
                <SingleSong
                  key={song.title}
                  title={song.title}
                  image={song.image}
                  activeSong={activeSong}
                  handleImageClick={handleImageClick}
                  isSmallScreen={isSmallScreen}
                  isPlaying={isPlaying}
                  songs={songs}
                  songIndex={songIndex}
                />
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
    </>
  );
};

export default SongCarousel;
