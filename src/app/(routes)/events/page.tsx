// Utils

// Next

// Components
import PageHeader from "@/app/components/general/PageHeader";
import AllEvents from "@/app/components/eventlist/AllEvents";
import Header from "@/app/components/general/Header";

export default async function EventList({ searchParams }) {
  const { page } = await searchParams;
  const currentPage = Number(page) || 1;
  return (
    <>
      <Header />
      <PageHeader title="Events" />
      <section className="page-grid pb-12 lg:pb-24">
        <AllEvents page={currentPage} />
      </section>
    </>
  );
}
