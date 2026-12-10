// Components
import Button from "./components/general/Button";

export default function NotFound() {
  return (
    <>
      <section className="stackcontainer justify-center items-center py-32">
        <div className="z-10 stackitem flex flex-col items-center">
          <h1 className="w-fit py-4">Sorry!</h1>
          <h2 className="w-fit py-4">
            We couldn't find the page you are looking for
          </h2>
          <p className="w-fit py-4">Please come back to the party later</p>
          <Button variant="primary" className="" href="/">
            Go to frontpage
          </Button>
        </div>
        <p
          aria-hidden="true"
          className="stackitem text-subtle/25 text-[25rem] self-center justify-self-center"
        >
          404
        </p>
      </section>
    </>
  );
}
