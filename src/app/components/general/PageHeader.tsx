// Utils

// Next

// Components

const PageHeader = ({ title }: { title: string }) => {
  return (
    <section className="flex flex-col items-center mb-16 pageheaderbg py-6 h-60 justify-center">
      <h1>{title}</h1>
      <span className=" bg-linear-(--gradient-line) h-0.5 w-40 md:w-50 lg:w-60 mt-8"></span>
    </section>
  );
};

export default PageHeader;
