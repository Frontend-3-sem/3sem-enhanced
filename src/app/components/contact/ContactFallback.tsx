const ContactFallback = () => {
  return (
    <>
      <section className="page-grid">
        <div className="mx-auto flex flex-col gap-4 w-full md:w-3/5 lg:w-1/2">
          <figure className="bg-fallback-text h-10 md:h-12 w-full"></figure>
          <figure className="bg-fallback-text h-10 md:h-12 w-full"></figure>
          <figure className="bg-fallback-text h-45 md:h-50 w-full"></figure>
          <div className="w-full flex justify-end">
            <figure className="bg-fallback-text h-12 w-32"></figure>
          </div>
        </div>
      </section>
    </>
  );
};

export default ContactFallback;
