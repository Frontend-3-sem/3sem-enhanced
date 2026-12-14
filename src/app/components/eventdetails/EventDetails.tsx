import Button from "../general/Button";

type EventDetailsProps = {
  slug: string;
  id: number;
  ageLimit: number;
  time: string;
  price: number;
  date: string;
  open: string;
  location: string;
  description: string;
  start: string;
};

const EventDetails = ({
  slug,
  id,
  ageLimit,
  time,
  price,
  date,
  open,
  location,
  description,
  start,
}: EventDetailsProps) => {
  return (
    <article className="grid">
      <div className="flex flex-wrap items-center my-6">
        <p className="uppercase pr-3 md:py-0 py-2">{location}</p>
        <p className="text-accent1 pr-3 py-2 md:py-0">
          {date} · {time}
        </p>
        <p className="pl-3 pr-3 border-l-2 border-subtle-text py-2 md:py-0">
          DOORS OPEN
        </p>
        <p className="pr-3 text-accent1 py-2 md:py-0">{open}</p>
        <p className="pl-3 pr-3 border-l-2 border-subtle-text py-2 md:py-0">
          START
        </p>
        <p className="text-accent1 py-2 md:py-0">{start}</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-[1fr_auto] mt-3">
        <p className="text-subtle-text mb-5 max-w-xl">{description}</p>
        <div className="mt-0 flex flex-col items-start md:items-end gap-5">
          <div className="md:text-right">
            <h3 className="mb-4">{price}</h3>
            <h3>{ageLimit}</h3>
          </div>

          <Button
            href={`/booking?eventId=${id}&event=${slug}`}
            className=""
            variant="gradient"
          >
            Book now
          </Button>
        </div>
      </div>
    </article>
  );
};

export default EventDetails;
