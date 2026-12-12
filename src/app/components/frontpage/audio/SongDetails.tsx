import Controls from "./Controls";
import Image from "next/image";
import { Song } from "@/app/utils/types";

type SongDetailsProps = {
  songs: Song[];
  activeSong: number;
  playedTime: number;
  songDuration: number;
  handleSeek: (value: number[]) => void;
  handleMute: () => void;
  handleNextSong: () => void;
  handlePlay: () => void;
  handlePreviousSong: () => void;
  handleShuffle: () => void;
  handleVolume: (value: number[]) => void;
  isPlaying: boolean;
  volume: number;
};

const SongDetails = ({
  songs,
  activeSong,
  playedTime,
  songDuration,
  handleSeek,
  handleMute,
  handleNextSong,
  handlePlay,
  handlePreviousSong,
  handleShuffle,
  handleVolume,
  isPlaying,
  volume,
}: SongDetailsProps) => {
  return (
    <>
      <div className="flex w-full">
        <Image
          width={200}
          height={200}
          src={songs[activeSong].image}
          alt={`${songs[activeSong].title} song cover`}
          className="w-1/4 h-auto hidden md:block"
        />
        <Controls
          playedTime={playedTime}
          songDuration={songDuration}
          handleSeek={handleSeek}
          songs={songs}
          activeSong={activeSong}
          handleMute={handleMute}
          handleNextSong={handleNextSong}
          handlePlay={handlePlay}
          handlePreviousSong={handlePreviousSong}
          handleShuffle={handleShuffle}
          handleVolume={handleVolume}
          isPlaying={isPlaying}
          volume={volume}
        />
      </div>
    </>
  );
};

export default SongDetails;
