// Utils

// Next

// Components

const PageHeader = ({ title }: { title: string }) => {
  return (
    <section className="flex flex-col items-center pageheaderbg py-6 pt-16 md:pt-24 h-fit justify-center mb-16">
      <h1 className="text-center">{title}</h1>
      <span className=" bg-linear-(--gradient-line) h-0.5 w-40 md:w-50 lg:w-60 mt-8 mb-8"></span>
    </section>
  );
};

export default PageHeader;
