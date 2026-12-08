"use client";

import "./globals.css";
import Button from "./components/general/Button";

export default function GlobalError({
  error,
}: {
  error: unknown;
  retry: () => void;
}) {
  return (
    <html lang="en">
      <body>
        <section className="stackcontainer justify-center items-center py-32">
          <div className="z-10 stackitem flex flex-col items-center">
            <h1 className="w-fit py-4">Sorry!</h1>
            <h2 className="w-fit py-4">
              We are experiencing technical difficulties
            </h2>
            <p className="w-fit py-4">Please come back to the party later</p>
            <Button variant="primary" className="" href="/">
              Go back
            </Button>
          </div>
          <p className="stackitem text-subtle/25 text-[25rem] self-center justify-self-center">
            500
          </p>
        </section>
      </body>
    </html>
  );
}
