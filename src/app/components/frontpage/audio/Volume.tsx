import { FaVolumeHigh, FaVolumeXmark } from "react-icons/fa6";
import { Slider } from "@/components/ui/slider";

type VolumeProps = {
  volume: number;
  handleMute: () => void;
  handleVolume: (value: number[]) => void;
};

const Volume = ({ volume, handleMute, handleVolume }: VolumeProps) => {
  return (
    <>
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
    </>
  );
};

export default Volume;
