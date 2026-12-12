import {
  FaRegCirclePause,
  FaRegCirclePlay,
  FaForwardFast,
  FaBackwardFast,
  FaShuffle,
} from "react-icons/fa6";

type ControlButtonsProps = {
  handlePreviousSong: () => void;
  handlePlay: () => void;
  isPlaying: boolean;
  handleNextSong: () => void;
  handleShuffle: () => void;
};
const ControlButtons = ({
  handlePreviousSong,
  handlePlay,
  isPlaying,
  handleNextSong,
  handleShuffle,
}: ControlButtonsProps) => {
  return (
    <>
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
    </>
  );
};

export default ControlButtons;
