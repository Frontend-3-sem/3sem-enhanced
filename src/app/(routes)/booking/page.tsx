// Utils

// Next
import { Suspense } from "react";
import type { Metadata } from "next";

// Components
import BookingForm from "@/app/components/booking/BookingForm";
import PageHeader from "@/app/components/general/PageHeader";
import Header from "@/app/components/general/Header";
import BookingFallback from "@/app/components/booking/BookingFallback";

export const metadata: Metadata = {
  title: "Book a table",
  description: "Choose an event and reserve a table at Night Club.",
};

const Booking = async ({ searchParams }) => {
  // AI brugt som sparringspartner i udvikling

  const { eventId } = await searchParams;

  const url = `${process.env.NEXT_PUBLIC_API_URL}/events`;
  const response = await fetch(url);
  const events = await response.json();

  let reservations = [];
  if (eventId) {
    const reservationUrl = `${process.env.NEXT_PUBLIC_API_URL}/reservations?eventId=${eventId}`;
    const reservationResponse = await fetch(reservationUrl);
    reservations = await reservationResponse.json();
  }

  const tables = [
    { tableId: 1, capacity: 4 },
    { tableId: 2, capacity: 4 },
    { tableId: 3, capacity: 6 },
    { tableId: 4, capacity: 4 },
    { tableId: 5, capacity: 8 },
    { tableId: 6, capacity: 4 },
    { tableId: 7, capacity: 4 },
    { tableId: 8, capacity: 6 },
    { tableId: 9, capacity: 4 },
    { tableId: 10, capacity: 8 },
    { tableId: 11, capacity: 4 },
    { tableId: 12, capacity: 4 },
    { tableId: 13, capacity: 6 },
    { tableId: 14, capacity: 4 },
    { tableId: 15, capacity: 8 },
  ];
  return (
    <>
      <Header />
      <PageHeader title="Book table" />
      <Suspense fallback={<BookingFallback />}>
        <BookingForm
          events={events}
          tables={tables}
          reservations={reservations}
        />
      </Suspense>
    </>
  );
};

export default Booking;
