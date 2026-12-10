"use client";

// Components
import "./globals.css";
import Button from "./components/general/Button";

export default function GlobalError({
  error,
  retry,
}: {
  error: unknown;
  retry: () => void;
}) {
  return (
    <html lang="en">
      <body>
        <main className="stackcontainer justify-center items-center py-32">
          <div className="z-10 stackitem flex flex-col items-center">
            <h1 className="w-fit py-4">Sorry!</h1>
            <h2 className="w-fit py-4">
              We are experiencing technical difficulties
            </h2>
            <p className="w-fit py-4">Please come back to the party later</p>
            <div className="flex gap-8 mt-8">
              <Button variant="primary" onClick={() => retry()}>
                Try again
              </Button>
              <Button variant="primary" href="/">
                Go to frontpage
              </Button>
            </div>
          </div>
          <p
            aria-hidden="true"
            className="stackitem text-subtle/25 text-[25rem] self-center justify-self-center"
          >
            500
          </p>
        </main>
      </body>
    </html>
  );
}
