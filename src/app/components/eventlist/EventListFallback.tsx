import Button from "../general/Button";
const EventListFallback = () => {
  return (
    <>
      <div className="full-bleed">
        <article className="grid md:grid-cols-5 lg:grid-cols-2 event">
          <figure className="w-full h-60 md:h-full md:col-span-2 lg:col-span-1 bg-fallback-img"></figure>
          <div className="p-6 lg:p-8 bg-background md:col-span-3 lg:col-span-1">
            <figure className="bg-fallback-text h-6 md:h-8 w-3/5"></figure>
            <figure className="my-4 lg:my-8 h-5 md:h-6 w-2/5 bg-fallback-text"></figure>
            <figure className="mb-2 lg:mb-3 bg-fallback-text h-4 md:h-5 w-3/4"></figure>
            <figure className="mb-2 lg:mb-3 bg-fallback-text h-4 md:h-5 w-78/100"></figure>
            <figure className="mb-8 lg:mb-16 bg-fallback-text h-4 md:h-5 w-68/100"></figure>
            <div className="flex justify-end">
              <Button className="" variant="primary" href="/events">
                Read More
              </Button>
            </div>
          </div>
        </article>
        <article className="grid md:grid-cols-5 lg:grid-cols-2 event">
          <figure className="w-full h-60 md:h-full md:col-span-2 lg:col-span-1 bg-fallback-img"></figure>
          <div className="p-6 lg:p-8 bg-background md:col-span-3 lg:col-span-1">
            <figure className="bg-fallback-text h-6 md:h-8 w-3/5"></figure>
            <figure className="my-4 lg:my-8 h-5 md:h-6 w-2/5 bg-fallback-text"></figure>
            <figure className="mb-2 lg:mb-3 bg-fallback-text h-4 md:h-5 w-3/4"></figure>
            <figure className="mb-2 lg:mb-3 bg-fallback-text h-4 md:h-5 w-78/100"></figure>
            <figure className="mb-8 lg:mb-16 bg-fallback-text h-4 md:h-5 w-68/100"></figure>
            <div className="flex justify-end">
              <Button className="" variant="primary" href="/events">
                Read More
              </Button>
            </div>
          </div>
        </article>
        <article className="grid md:grid-cols-5 lg:grid-cols-2 event">
          <figure className="w-full h-60 md:h-full md:col-span-2 lg:col-span-1 bg-fallback-img"></figure>
          <div className="p-6 lg:p-8 bg-background md:col-span-3 lg:col-span-1">
            <figure className="bg-fallback-text h-6 md:h-8 w-3/5"></figure>
            <figure className="my-4 lg:my-8 h-5 md:h-6 w-2/5 bg-fallback-text"></figure>
            <figure className="mb-2 lg:mb-3 bg-fallback-text h-4 md:h-5 w-3/4"></figure>
            <figure className="mb-2 lg:mb-3 bg-fallback-text h-4 md:h-5 w-78/100"></figure>
            <figure className="mb-8 lg:mb-16 bg-fallback-text h-4 md:h-5 w-68/100"></figure>
            <div className="flex justify-end">
              <Button className="" variant="primary" href="/events">
                Read More
              </Button>
            </div>
          </div>
        </article>
      </div>
    </>
  );
};

export default EventListFallback;
