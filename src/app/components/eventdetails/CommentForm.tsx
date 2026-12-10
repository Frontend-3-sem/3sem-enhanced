"use client";

import { initialCommentForm } from "@/app/schema/commentSchema";
import postComment from "@/app/utils/postComment";

import { useActionState, useState, useEffect } from "react";
import { useRouter } from "next/navigation";

import Button from "../general/Button";

const CommentForm = ({ eventId }) => {
  const [state, postCommentAction, isPending] = useActionState(postComment, {
    success: null,
    message: "",
  });

  const router = useRouter();
  const [formFields, setFormFields] = useState(initialCommentForm);

  useEffect(() => {
    if (state.success) {
      setFormFields(initialCommentForm);
      router.refresh();
    }
  }, [state.success, router]);

  function handleChange(event) {
    const { name, value } = event.target;

    setFormFields((currentFields) => ({
      ...currentFields,
      [name]: value,
    }));
  }

  return (
    <section className="flex flex-col">
      <form action={postCommentAction}>
        <div className="grid sm:grid-cols-2 gap-5 pb-5 sm:gap-x-5 sm:pb-3">
          <div>
            <input
              type="text"
              name="name"
              value={formFields.name}
              onChange={handleChange}
              placeholder="Your Name"
              className="p-4 w-full border border-text focus:outline-0 focus:border-accent1"
              aria-label="Your name"
              aria-required="true"
              aria-invalid={!!state.fieldErrors?.name?.[0]}
              aria-describedby={
                state.fieldErrors?.name?.[0] ? "comment-name-error" : undefined
              }
            />

            {state.fieldErrors?.name?.[0] && (
              <p id="comment-name-error" className="mt-2 text-accent1">
                {state.fieldErrors.name[0]}
              </p>
            )}
          </div>

          <div>
            <input
              type="email"
              name="email"
              value={formFields.email}
              onChange={handleChange}
              placeholder="Your Email"
              className="p-4 w-full border border-text focus:outline-0 focus:border-accent1"
              aria-label="Your Email"
              aria-required="true"
              aria-invalid={!!state.fieldErrors?.email?.[0]}
              aria-describedby={
                state.fieldErrors?.email?.[0]
                  ? "comment-email-error"
                  : undefined
              }
            />

            {state.fieldErrors?.email?.[0] && (
              <p id="comment-email-error" className="mt-2 text-accent1">
                {state.fieldErrors.email[0]}
              </p>
            )}
          </div>
        </div>

        <div className="col-span-2 md:mt-2">
          <textarea
            name="content"
            id="content"
            value={formFields.content}
            onChange={handleChange}
            placeholder="Your Comment"
            className="p-4 w-full border border-text focus:outline-0 focus:border-accent1 min-h-60"
            aria-label="Your Comment"
            aria-required="true"
            aria-invalid={!!state.fieldErrors?.content?.[0]}
            aria-describedby={
              state.fieldErrors?.content?.[0]
                ? "comment-content-error"
                : undefined
            }
          />
          {state.fieldErrors?.content?.[0] && (
            <p id="comment-content-error" className="text-accent1 mt-2">
              {state.fieldErrors.content[0]}
            </p>
          )}
        </div>

        <div className="col-span-2 grid w-full grid-cols-2 items-center mt-2">
          {state?.message && (
            <p className={state.success ? "text-text" : "text-accent1"}>
              {state.message}
            </p>
          )}
        </div>

        <div className="flex justify-end mt-4">
          <Button
            type="submit"
            disabled={isPending}
            className="col-start-2 justify-self-end"
          >
            {isPending ? "Sending" : "Submit"}
          </Button>
        </div>

        <input type="hidden" name="eventId" value={eventId} />
      </form>
    </section>
  );
};

export default CommentForm;
