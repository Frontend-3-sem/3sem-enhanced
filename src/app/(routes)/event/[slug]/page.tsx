import formatDate from "@/app/utils/formatDate";
import formatYear from "@/app/utils/formatYear";
import formatTime from "@/app/utils/formatTime";

import { Suspense } from "react";
import Image from "next/image";
import { notFound } from "next/navigation";
import { Metadata } from "next";

import PageHeader from "@/app/components/general/PageHeader";
import EventDetails from "@/app/components/eventdetails/EventDetails";
import Comment from "@/app/components/eventdetails/Comment";
import CommentForm from "@/app/components/eventdetails/CommentForm";
import SkeletonEvent from "@/components/ui/skeletonEvent";
import Header from "@/app/components/general/Header";

type Props = {
  params: Promise<{ slug: string }>;
};

type EventData = {
  id: number;
  slug: string;
  title: string;
  description: string;
  category: string;
  lineup: string[];
  ageLimit: number;
  price: number;
  date: string;
  doorsOpen: string;
  location: string;
  heroAsset: { url: string; width: number; height: number; alt: string };
  schedule: { time: string; label: string }[];
};

type CommentData = {
  id: number;
  name: string;
  date: string;
  content: string;
};

async function fetchEvent(slug: string): Promise<EventData | null> {
  const response = await fetch(
    `${process.env.NEXT_PUBLIC_API_URL}/events/${slug}`,
    { next: { revalidate: 60 } },
  );

  if (response.status === 404) return null;
  if (!response.ok)
    throw new Error(`Failed to fetch event: ${response.status}`);

  return response.json();
}

async function fetchComments(eventId: number): Promise<CommentData[]> {
  const response = await fetch(
    `${process.env.NEXT_PUBLIC_API_URL}/comments?eventId=${eventId}`,
    { next: { tags: [`comments-${eventId}`] } },
  );

  if (!response.ok) return [];
  return response.json();
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const slug = (await params).slug;
  const event = await fetchEvent(slug);

  if (!event) return { title: "Event not found" };

  return {
    title: event.title,
    description: event.description,
  };
}

export default async function EventPage({ params }: Props) {
  const { slug } = await params;

  return (
    <Suspense fallback={<SkeletonEvent />}>
      <EventContent slug={slug} />
    </Suspense>
  );
}

async function EventContent({ slug }: { slug: string }) {
  const event = await fetchEvent(slug);

  if (!event) notFound();

  return (
    <>
      <Header />
      <PageHeader title={event.title} />

      <div className="page-grid pb-12 lg:pb-24">
        <Image
          width={event.heroAsset.width}
          height={event.heroAsset.height}
          priority
          src={`${process.env.NEXT_PUBLIC_API_URL}${event.heroAsset.url}`}
          alt={event.heroAsset.alt}
          className="w-full aspect-21/8 object-top object-cover"
        />

        <div className="mt-10">
          {event.schedule.map((item) => (
            <div key={item.time} className="flex gap-4">
              <span className="font-semibold">{item.time}</span>
              <span className="text-subtle-text">{item.label}</span>
            </div>
          ))}
        </div>

        <h3 className="mt-10 mb-4">{event.category}</h3>
        <h3>{event.lineup.join(" - ")}</h3>

        <EventDetails
          id={event.id}
          slug={event.slug}
          ageLimit={event.ageLimit}
          price={event.price}
          date={formatDate(event.date)}
          time={formatTime(event.date)}
          open={formatTime(event.doorsOpen)}
          start={formatTime(event.date)}
          location={event.location}
          description={event.description}
        />
        <Suspense
          fallback={<p className="text-subtle-text">Loading comments...</p>}
        >
          <Comments eventId={event.id} />
        </Suspense>
      </div>
    </>
  );
}

async function Comments({ eventId }: { eventId: number }) {
  const comments = await fetchComments(eventId);

  return (
    <>
      <section className="mt-30 md:mt-40">
        <h3 className="font-extrabold mb-2">
          {comments.length} {comments.length === 1 ? "comment" : "comments"}
        </h3>

        <div className="flex flex-col divide-y divide-subtle max-w-3xl">
          {comments.map((comment) => (
            <Comment
              key={comment.id}
              id={comment.id}
              eventId={eventId}
              name={comment.name}
              date={formatYear(comment.date)}
              content={comment.content}
            />
          ))}
        </div>

        <h2 className="pt-10 pb-8 md:w-2/3">Leave a comment</h2>
        <CommentForm eventId={eventId} />
      </section>
    </>
  );
}
