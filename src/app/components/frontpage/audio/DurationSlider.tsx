import { Slider } from "@/components/ui/slider";
import formatPlayTime from "@/app/utils/formatPlayTime";
import { Song } from "@/app/utils/types";

type DurationSliderProps = {
  playedTime: number;
  songDuration: number;
  songs: Song[];
  activeSong: number;
  handleSeek: (value: number[]) => void;
};
const DurationSlider = ({
  playedTime,
  songDuration,
  songs,
  activeSong,
  handleSeek,
}: DurationSliderProps) => {
  return (
    <>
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
    </>
  );
};

export default DurationSlider;
