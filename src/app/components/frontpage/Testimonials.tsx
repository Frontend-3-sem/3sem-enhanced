// Components
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "@/components/ui/carousel";
import TestimonialsCard from "./TestimonialsCard";
const Testimonials = () => {
  return (
    <>
      <section className="page-grid footerbg">
        <Carousel className="md:grid md:grid-cols-subgrid flex flex-col full-bleed">
          <CarouselPrevious className="col-start-1 justify-self-end self-center hidden md:flex justify-end md:mr-4 " />
          <CarouselContent className="col-start-2 mx-4 ">
            <FetchPeople />
          </CarouselContent>
          <div className="flex gap-6 justify-center md:justify-start pb-12 md:ml-4 md:gap-0 col-start-3">
            <CarouselPrevious className="self-center md:hidden" />
            <CarouselNext className="self-center md:ml-2" />
          </div>
        </Carousel>
      </section>
    </>
  );
};

const FetchPeople = async () => {
  const url = `${process.env.NEXT_PUBLIC_API_URL}/testimonials`;
  const response = await fetch(url);
  const people = await response.json();

  return (
    <>
      {people.map((person) => (
        <CarouselItem key={person.id}>
          <TestimonialsCard
            w={person.asset.width}
            h={person.asset.height}
            src={`${process.env.NEXT_PUBLIC_API_URL}${person.asset.url}`}
            alt={person.asset.alt}
            personName={person.name}
            content={person.content}
          />{" "}
        </CarouselItem>
      ))}
    </>
  );
};

export default Testimonials;
