"use client";
// Utils
import postContact from "@/app/utils/postContact";
import { initialContactForm } from "@/app/schema/contactSchema";

// Next / React
import { useActionState } from "react";
import { useState, useEffect } from "react";

// Components
import Button from "../general/Button";

const ContactForm = () => {
  const [state, postContactAction, isPending] = useActionState(postContact, {
    success: null,
    message: "",
  });
  const [formFields, setFormFields] = useState(initialContactForm);

  useEffect(() => {
    if (state.success) setFormFields(initialContactForm);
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
      <section className="page-grid">
        <form
          aria-label="Contact form"
          className="mx-auto flex flex-col gap-4 w-full md:w-3/5 lg:w-1/2"
          action={postContactAction}
        >
          <input
            aria-label="Your name"
            aria-required="true"
            aria-invalid={!!state.fieldErrors?.name?.[0]}
            aria-describedby={
              state.fieldErrors?.name?.[0] ? "contact-name-error" : undefined
            }
            type="text"
            name="name"
            placeholder="Your Name"
            value={formFields.name}
            onChange={handleChange}
            className="p-4 w-full border-2 border-text hover:border-accent1 focus:outline-0 focus:border-accent1"
          />
          {state.fieldErrors?.name?.[0] && (
            <p id="contact-name-error" className="text-accent1">
              {state.fieldErrors.name[0]}
            </p>
          )}
          <input
            aria-label="Your email"
            aria-required="true"
            aria-invalid={!!state.fieldErrors?.email?.[0]}
            aria-describedby={
              state.fieldErrors?.email?.[0] ? "contact-email-error" : undefined
            }
            type="email"
            name="email"
            placeholder="Your Email"
            value={formFields.email}
            onChange={handleChange}
            className="p-4 w-full border-2 border-text hover:border-accent1 focus:outline-0 focus:border-accent1"
          />
          {state.fieldErrors?.email?.[0] && (
            <p id="contact-email-error" className="text-accent1">
              {state.fieldErrors.email[0]}
            </p>
          )}

          <textarea
            aria-label="Your message"
            aria-required="true"
            aria-invalid={!!state.fieldErrors?.content?.[0]}
            aria-describedby={
              state.fieldErrors?.content?.[0]
                ? "contact-content-error"
                : undefined
            }
            name="content"
            id="content"
            placeholder="Your Message"
            value={formFields.content}
            onChange={handleChange}
            className="p-4 w-full border-2 border-text hover:border-accent1 focus:outline-0 focus:border-accent1 min-h-50"
          ></textarea>
          {state.fieldErrors?.content?.[0] && (
            <p id="contact-content-error" className="text-accent1">
              {state.fieldErrors.content[0]}
            </p>
          )}
          <div className="grid grid-cols-2 w-full items-center">
            <p
              role="status"
              className={`${state.success ? "text-text" : "text-accent1"}`}
            >
              {state.message}
            </p>

            <Button type="submit" className="col-start-2 justify-self-end">
              {isPending ? "Sending" : "Send"}
            </Button>
          </div>
        </form>
      </section>
    </>
  );
};

export default ContactForm;
