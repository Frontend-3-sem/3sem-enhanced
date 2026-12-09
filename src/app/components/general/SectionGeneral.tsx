// Utils

// Next
import { useId } from "react";

// Components

const SectionGeneral = ({
  title,
  children,
  className = "",
}: {
  title: string;
  children: React.ReactNode;
  className?: string;
}) => {
  const headingId = useId();
  return (
    <section
      aria-labelledby={headingId}
      className={`${className}  page-grid pb-12 pt-12 lg:pt-28 lg:pb-24`}
    >
      <div className="w-fit justify-self-center items-center flex flex-col mb-12 lg:mb-24">
        <h2 className="text-center" id={headingId}>
          {title}
        </h2>
        <span
          aria-hidden="true"
          className="bg-linear-(--gradient-line) h-0.5 w-40 md:w-50 lg:w-60 mt-8"
        ></span>
      </div>
      {children}
    </section>
  );
};

export default SectionGeneral;
