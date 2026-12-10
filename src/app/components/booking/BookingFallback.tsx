const BookingFallback = () => {
  return (
    <>
      <section
        aria-label="Choose a table"
        className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-6 md:gap-12 lg:gap-16"
      >
        <figure className="bg-fallback-img aspect-3/2"></figure>
        <figure className="bg-fallback-img aspect-3/2"></figure>
        <figure className="bg-fallback-img aspect-3/2"></figure>
        <figure className="bg-fallback-img aspect-3/2"></figure>
        <figure className="bg-fallback-img aspect-3/2"></figure>
        <figure className="bg-fallback-img aspect-3/2"></figure>
        <figure className="bg-fallback-img aspect-3/2"></figure>
        <figure className="bg-fallback-img aspect-3/2"></figure>
        <figure className="bg-fallback-img aspect-3/2"></figure>
        <figure className="bg-fallback-img aspect-3/2"></figure>
        <figure className="bg-fallback-img aspect-3/2"></figure>
        <figure className="bg-fallback-img aspect-3/2"></figure>
        <figure className="bg-fallback-img aspect-3/2"></figure>
        <figure className="bg-fallback-img aspect-3/2"></figure>
        <figure className="bg-fallback-img aspect-3/2"></figure>
      </section>
      <section className="page-grid py-10 lg:py-16">
        <figure className="bg-fallback-text h-6 md:h-8 w-3/5 mt-10 mb-8"></figure>
        <div className="flex flex-col md:grid md:grid-cols-2 w-full gap-3">
          <figure className="bg-fallback-text h-10 md:h-12 w-full"></figure>
          <figure className="bg-fallback-text h-10 md:h-12 w-full"></figure>
          <figure className="bg-fallback-text h-10 md:h-12 w-full"></figure>
          <figure className="bg-fallback-text h-10 md:h-12 w-full"></figure>
          <figure className="bg-fallback-text h-10 md:h-12 w-full"></figure>
          <figure className="bg-fallback-text h-10 md:h-12 w-full"></figure>
          <figure className="bg-fallback-text h-45 md:h-50 w-full col-span-2"></figure>
        </div>
      </section>
    </>
  );
};

export default BookingFallback;
