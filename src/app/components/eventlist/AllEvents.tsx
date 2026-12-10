// Utils
import formatDate from "@/app/utils/formatDate";
import formatTime from "@/app/utils/formatTime";

// Next
import Link from "next/link";
import { Suspense } from "react";

// Components
import EventCard from "./EventCard";
import ArrowButton from "../general/ArrowButton";
import EventListFallback from "./EventListFallback";

export default async function AllEvents({ page }) {
  return (
    <>
      <Suspense key={page} fallback={<EventListFallback />}>
        <FetchEvents page={page} />
      </Suspense>
    </>
  );
}

const FetchEvents = async ({ page }) => {
  const url = `${process.env.NEXT_PUBLIC_API_URL}/events?_page=${page}&_limit=3`;
  const response = await fetch(url);
  const total = Number(response.headers.get("X-Total-Count"));
  const totalPages = Math.ceil(total / 3);
  const events = await response.json();

  console.log("Events from API:", events);

  return (
    <>
      <div className="full-bleed">
        {events.map((event) => (
          <EventCard
            key={event.id}
            slug={event.slug}
            w={event.asset.width}
            h={event.asset.height}
            src={`${process.env.NEXT_PUBLIC_API_URL}${event.asset.url}`}
            alt={event.asset.alt}
            title={event.title}
            date={formatDate(event.date)}
            open={formatTime(event.doorsOpen)}
            location={event.location}
            description={event.description}
          />
        ))}
      </div>
      <nav aria-label="Pagination" className="flex justify-center gap-6 mt-12">
        {page > 1 && (
          <ArrowButton href={`?page=${page - 1}`} variant="leftLink" />
        )}
        <div className="flex justify-center gap-6 items-center">
          <Link
            aria-label="Page 1"
            aria-current={page === 1 ? "page" : undefined}
            className={` m-0 hover:underline ${page === 1 ? "underline" : ""}`}
            href={`?page=1`}
          >
            1
          </Link>
          <Link
            aria-label="Page 2"
            aria-current={page === 2 ? "page" : undefined}
            className={`hover:underline m-0 ${page === 2 ? "underline" : ""}`}
            href={`?page=2`}
          >
            2
          </Link>
          <Link
            aria-label="Page 3"
            aria-current={page === 3 ? "page" : undefined}
            className={`hover:underline m-0 ${page === 3 ? "underline" : ""}`}
            href={`?page=3`}
          >
            3
          </Link>
        </div>
        {page < totalPages && (
          <ArrowButton href={`?page=${page + 1}`} variant="rightLink" />
        )}
      </nav>
    </>
  );
};
