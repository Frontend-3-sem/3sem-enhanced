// Utils

// Next
import Image from "next/image";
import Button from "../general/Button";
import Link from "next/link";

// Components

const EventCard = ({
  id,
  w,
  h,
  src,
  alt,
  title,
  date,
  open,
  location,
  description,
}) => {
  return (
    <>
      <article className="grid md:grid-cols-5 lg:grid-cols-2 event">
        <Image
          width={w}
          height={h}
          src={src}
          alt={alt}
          className="w-full md:col-span-2 lg:col-span-1"
        ></Image>
        <div className="p-6 lg:p-8 bg-background md:col-span-3 lg:col-span-1">
          <h3>{title}</h3>
          <div className="flex divide-x-2 divide-subtle-text my-4 lg:my-8">
            <p className="text-accent1 pr-3">
              {date} · {open}
            </p>

            <p className="m-0 pl-3">{location}</p>
          </div>
          <p className="text-subtle-text mb-8 lg:mb-16">{description}</p>
          <div className="flex justify-end">
            <Button
              className=""
              variant="primary"
              href={`/eventpage/${id}`}
              aria-label={`Read more about ${title}`}
            >
              Read More
            </Button>
          </div>
        </div>
      </article>
    </>
  );
};

export default EventCard;
