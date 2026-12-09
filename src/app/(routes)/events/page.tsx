// Utils

// Next
import type { Metadata } from "next";

// Components
import PageHeader from "@/app/components/general/PageHeader";
import AllEvents from "@/app/components/eventlist/AllEvents";
import Header from "@/app/components/general/Header";

export const metadata: Metadata = {
  title: "Events",
  description: "See upcoming events at Night Club and book your table.",
};

export default async function EventList({ searchParams }) {
  const { page } = await searchParams;
  const currentPage = Number(page) || 1;
  return (
    <>
      <Header />
      <PageHeader title="Events" />
      <section className="page-grid py-12 lg:py-16">
        <AllEvents page={currentPage} />
      </section>
    </>
  );
}
