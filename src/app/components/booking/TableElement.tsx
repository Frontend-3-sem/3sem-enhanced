// Utils

// Next
import Image from "next/image";

// Components
const TableElement = ({
  capacity,
  tableId,
  reserved,
  className,
  onTableSelect,
  isSelected,
  locked,
  onLockedClick,
}) => {
  function handleClick() {
    if (locked) {
      onLockedClick();
      return;
    }
    onTableSelect(tableId, "booking-heading");
  }
  return (
    <>
      <button
        className={`stackcontainer  ${locked || reserved ? "cursor-default" : "cursor-pointer focus:scale-96 focus:outline-0 focus:underline focus:decoration-accent1 focus:underline-offset-4 hover:scale-98 hover:underline hover:decoration-accent1 hover:underline-offset-4"} ${locked ? "opacity-50" : ""}`}
        onClick={handleClick}
        disabled={reserved}
        aria-label={`Table ${tableId}, ${capacity} seats${reserved ? ", reserved" : ""}${locked && !reserved ? ", choose an event first" : ""}`}
        aria-pressed={reserved ? undefined : isSelected}
        aria-disabled={locked}
      >
        <Image
          width={300}
          height={200}
          src={`/assets/table/table${capacity}.svg`}
          alt=""
          className={`stackitem h-full w-auto place-self-center ${className} ${reserved ? "opacity-35" : ""}`}
        ></Image>
        <p
          className={`stackitem place-self-center ${isSelected ? "text-2xl underline decoration-accent1 underline-offset-4" : ""} ${reserved ? "text-accent1" : ""}`}
        >
          {tableId}
        </p>
        {reserved && (
          <Image
            width={300}
            height={200}
            src={`/assets/table/reserved.svg`}
            alt=""
            className={`stackitem h-full w-4/5 place-self-center z-10`}
          ></Image>
        )}
      </button>
    </>
  );
};

export default TableElement;
