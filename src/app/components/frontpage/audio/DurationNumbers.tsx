import formatPlayTime from "@/app/utils/formatPlayTime";
type DurationNumbersProps = {
  playedTime: number;
  songDuration: number;
};
const DurationNumbers = ({
  playedTime,
  songDuration,
}: DurationNumbersProps) => {
  return (
    <>
      <div className="flex w-fit items-center">
        <p>{formatPlayTime(playedTime)}</p>
        <span className="mt-0 px-1">/</span>
        <p>{formatPlayTime(songDuration)}</p>
      </div>
    </>
  );
};

export default DurationNumbers;
