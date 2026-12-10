"use client";
// Utils
import postNewsletters from "@/app/utils/postNewsletters";
import { initialEmail } from "@/app/schema/newsletterSchema";

// Next / React
import { useActionState } from "react";
import { useState, useEffect } from "react";

// Components
import Button from "../general/Button";
const Newsletter = () => {
  const [state, postNewslettersAction, isPending] = useActionState(
    postNewsletters,
    {
      success: null,
      message: "",
    },
  );
  const [formFields, setFormFields] = useState(initialEmail);

  useEffect(() => {
    if (state.success) setFormFields(initialEmail);
  }, [state]);

  function handleChange(event) {
    const { name, value } = event.target;

    setFormFields((currentFields) => ({
      ...currentFields,
      [name]: value,
    }));
  }
  return (
    <>
      <section className="page-grid py-12 lg:py-24">
        <div className="flex flex-col items-center">
          <h3 id="newsletter-heading" className="my-6">
            Want the latest Night Club news?
          </h3>
          <p>
            Subscribe to our newsletter and never miss an
            <span className="text-accent1"> event</span>
          </p>
          <form
            aria-labelledby="newsletter-heading"
            className="pt-16 w-full md:flex md:flex-col md:items-center"
            action={postNewslettersAction}
          >
            <div className="flex md:flex-row flex-col gap-4 md:gap-8 md:max-w-3xl">
              <div className="flex-col w-full md:min-w-sm">
                <input
                  type="email"
                  name="email"
                  placeholder="Enter Your Email"
                  value={formFields.email}
                  onChange={handleChange}
                  className="p-2 w-full focus:p-2 border-b-2 h-12 md:self-start mb-4"
                  aria-label="Your email"
                  aria-required="true"
                  aria-invalid={!!state.fieldErrors?.email?.[0]}
                  aria-describedby={
                    state.fieldErrors?.email?.[0]
                      ? "newsletter-email-error"
                      : undefined
                  }
                />
                {state.fieldErrors?.email?.[0] && (
                  <p id="newsletter-email-error" className="">
                    {state.fieldErrors.email[0]}
                  </p>
                )}
              </div>
              <Button type="submit" className="md:self-start self-center">
                {isPending ? "Subscribing" : "Subscribe"}
              </Button>
            </div>

            <p
              role="status"
              className={`${state.success ? "text-text" : "text-accent1"} mt-6`}
            >
              {state.message}
            </p>
          </form>
        </div>
      </section>
    </>
  );
};

export default Newsletter;
