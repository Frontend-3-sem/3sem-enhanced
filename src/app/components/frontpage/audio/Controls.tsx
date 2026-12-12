import DurationSlider from "./DurationSlider";
import DurationNumbers from "./DurationNumbers";
import ControlButtons from "./ControlButtons";
import Volume from "./Volume";
import { Song } from "@/app/utils/types";

type ControlsProps = {
  playedTime: number;
  songDuration: number;
  handleSeek: (value: number[]) => void;
  songs: Song[];
  activeSong: number;
  volume: number;
  handleVolume: (value: number[]) => void;
  handleMute: () => void;
  handleNextSong: () => void;
  handlePreviousSong: () => void;
  handlePlay: () => void;
  handleShuffle: () => void;
  isPlaying: boolean;
};
const Controls = ({
  playedTime,
  songDuration,
  handleSeek,
  songs,
  activeSong,
  volume,
  handleVolume,
  handleMute,
  handleNextSong,
  handlePreviousSong,
  handlePlay,
  handleShuffle,
  isPlaying,
}: ControlsProps) => {
  return (
    <>
      <div className="w-full px-8 flex flex-col justify-center">
        <DurationSlider
          playedTime={playedTime}
          songDuration={songDuration}
          handleSeek={handleSeek}
          songs={songs}
          activeSong={activeSong}
        />
        <div className="flex md:flex-row flex-col justify-between items-center md:mt-8 my-6 md:mb-0">
          <DurationNumbers
            playedTime={playedTime}
            songDuration={songDuration}
          />

          <ControlButtons
            handleNextSong={handleNextSong}
            handlePreviousSong={handlePreviousSong}
            handlePlay={handlePlay}
            handleShuffle={handleShuffle}
            isPlaying={isPlaying}
          />

          <Volume
            volume={volume}
            handleMute={handleMute}
            handleVolume={handleVolume}
          />
        </div>
      </div>
    </>
  );
};

export default Controls;
