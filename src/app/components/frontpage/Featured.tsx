// Utils
import formatDate from "@/app/utils/formatDate";
import formatTime from "@/app/utils/formatTime";

// Next / React
import { Suspense } from "react";

// Components
import SectionGeneral from "../general/SectionGeneral";
import FeaturedCard from "./FeaturedCard";

const Featured = () => {
  return (
    <>
      <SectionGeneral
        className="bg-background bg-[url(/assets/bg/slider_bg_overlay.webp)] bg-cover"
        title="Featured Events"
      >
        <Suspense fallback={<p>Loading featured events...</p>}>
          <FetchFeatured />
        </Suspense>
      </SectionGeneral>
    </>
  );
};

const FetchFeatured = async ({}) => {
  const url = `${process.env.NEXT_PUBLIC_API_URL}/events`;
  const response = await fetch(url);
  const events = await response.json();
  const isFeatured = events.filter((event) => event.isFeatured === true);

  return (
    <>
      <div className="grid md:grid-cols-2 gap-6">
        {isFeatured.map((event) => (
          <FeaturedCard
            key={event.id}
            slug={event.slug}
            id={event.id}
            w={event.asset.width}
            h={event.asset.height}
            src={`${process.env.NEXT_PUBLIC_API_URL}${event.asset.url}`}
            alt={event.asset.alt}
            title={event.title}
            date={formatDate(event.date)}
            open={formatTime(event.doorsOpen)}
            location={event.location}
            excerpt={event.excerpt}
          />
        ))}
      </div>
    </>
  );
};

export default Featured;
