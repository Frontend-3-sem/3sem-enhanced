"use client";
// Utils
import postBooking from "@/app/utils/postBooking";
import { initialBookingForm } from "@/app/schema/bookingSchema";

// Next / React
import { useActionState } from "react";
import { useState, useEffect } from "react";
import { useSearchParams } from "next/navigation";
import { useRouter } from "next/navigation";

// Components
import Button from "../general/Button";
import EventSelect from "./EventSelect";
import TableOverview from "./TableOverview";
import {
  Tooltip,
  TooltipContent,
  TooltipTrigger,
} from "@/components/ui/tooltip";

const BookingForm = ({ events, tables, reservations }) => {
  const router = useRouter();
  const searchParams = useSearchParams();
  const chosenId = searchParams.get("eventId");
  const chosenEvent = events.find((event) => String(event.id) === chosenId);

  const [state, postBookingAction, isPending] = useActionState(postBooking, {
    success: null,
    message: "",
  });
  const [formFields, setFormFields] = useState({
    ...initialBookingForm,
    eventId: chosenEvent ? chosenEvent.id : initialBookingForm.eventId,
  });

  const [showEventHint, setShowEventHint] = useState(false);
  const selectedEvent = events.find((event) => event.id === formFields.eventId);

  useEffect(() => {
    if (state.success) setFormFields(initialBookingForm);
  }, [state]);

  // ************************************************ Handlers *********************************************

  function handleChange(event) {
    const { name, value } = event.target;

    setFormFields((currentFields) => ({
      ...currentFields,
      [name]: value,
    }));
  }
  function handleSelect(value) {
    setFormFields((currentFields) => ({
      ...currentFields,
      eventId: value,
      table: initialBookingForm.table,
    }));
    router.replace(`/booking?eventId=${value}`, { scroll: false });
  }

  function handleTableSelect(tableId, id: string) {
    setFormFields((currentFields) => ({
      ...currentFields,
      table: tableId,
    }));
    const element = document.getElementById(id);
    element?.scrollIntoView({ behavior: "smooth" });
  }

  function handleLockedClick() {
    setShowEventHint(true);
    document
      .getElementById("event-field")
      ?.scrollIntoView({ behavior: "smooth", block: "center" });
  }
  return (
    <>
      <section className="page-grid py-12 lg:py-16">
        <TableOverview
          onTableSelect={handleTableSelect}
          selectedTable={formFields.table}
          reservations={reservations}
          tables={tables}
          locked={!formFields.eventId}
          onLockedClick={handleLockedClick}
        />
      </section>
      {/* AI hjælp til Aria labels og kobling til fejlmeddelelser */}
      <section className="page-grid py-10 lg:py-16">
        <h2 id="booking-heading" className="pt-10 pb-8 md:w-2/3">
          Booking details
        </h2>
        <form
          aria-labelledby="booking-heading"
          className="w-full"
          action={postBookingAction}
        >
          <div className="flex flex-col md:grid md:grid-cols-2 w-full gap-3">
            <div>
              <input
                aria-required="true"
                aria-label="Your name"
                aria-invalid={!!state.fieldErrors?.name?.[0]}
                aria-describedby={
                  state.fieldErrors?.name?.[0] ? "name-error" : undefined
                }
                type="text"
                name="name"
                placeholder="Your Name"
                value={formFields.name}
                onChange={handleChange}
                className="p-4 w-full border border-text hover:border-accent1 focus:outline-0 focus:border-accent1"
              />
              {state.fieldErrors?.name?.[0] && (
                <p id="name-error" className="mt-2 text-accent1">
                  {state.fieldErrors.name[0]}
                </p>
              )}
            </div>
            <div>
              <input
                aria-required="true"
                aria-label="Your Email"
                aria-invalid={!!state.fieldErrors?.email?.[0]}
                aria-describedby={
                  state.fieldErrors?.email?.[0] ? "email-error" : undefined
                }
                type="email"
                name="email"
                placeholder="Your Email"
                value={formFields.email}
                onChange={handleChange}
                className="p-4 w-full border border-text hover:border-accent1 focus:outline-0 focus:border-accent1"
              />
              {state.fieldErrors?.email?.[0] && (
                <p id="email-error" className="mt-2 text-accent1">
                  {state.fieldErrors.email[0]}
                </p>
              )}
            </div>
            <div>
              <Tooltip>
                <TooltipTrigger
                  render={
                    <input
                      aria-required="true"
                      aria-label="Table number"
                      aria-invalid={!!state.fieldErrors?.table?.[0]}
                      aria-describedby={
                        state.fieldErrors?.table?.[0]
                          ? "table-error"
                          : undefined
                      }
                      type="number"
                      name="table"
                      placeholder="Table number"
                      onChange={handleChange}
                      value={formFields.table}
                      className="p-4 w-full border border-text focus:outline-0 focus:border-accent1 hover:cursor-not-allowed"
                      readOnly
                    />
                  }
                />
                <TooltipContent align="start">
                  <p className="text-background px-2 py-1">
                    Please choose a table above
                  </p>
                </TooltipContent>
              </Tooltip>
              <p id="table-hint" className="sr-only">
                Choose a table in the table overview above
              </p>
              {state.fieldErrors?.table?.[0] && (
                <p id="table-error" className="mt-2 text-accent1 text-left">
                  {state.fieldErrors.table[0]}
                </p>
              )}
            </div>
            <div>
              <input
                aria-required="true"
                aria-label="Number of guests"
                aria-invalid={!!state.fieldErrors?.guests?.[0]}
                aria-describedby={
                  state.fieldErrors?.guests?.[0] ? "guests-error" : undefined
                }
                type="number"
                name="guests"
                placeholder="Number of Guests"
                max="8"
                min="1"
                value={formFields.guests}
                onChange={handleChange}
                className="p-4 w-full border border-text hover:border-accent1 focus:outline-0 focus:border-accent1"
              />
              {state.fieldErrors?.guests?.[0] && (
                <p id="guests-error" className="mt-2 text-accent1">
                  {state.fieldErrors.guests[0]}
                </p>
              )}
            </div>
            <div id="event-field">
              <EventSelect
                events={events}
                value={formFields.eventId}
                onSelectChange={handleSelect}
                describedBy={
                  state.fieldErrors?.eventId?.[0] ? "event-error" : undefined
                }
                invalid={!!state.fieldErrors?.eventId?.[0]}
              />
              {showEventHint && !formFields.eventId && (
                <p role="alert" className="mt-2 text-accent1">
                  Please choose an event before you pick a table.
                </p>
              )}
              {state.fieldErrors?.eventId?.[0] && (
                <p id="event-error" className="mt-2 text-accent1">
                  {state.fieldErrors.eventId[0]}
                </p>
              )}{" "}
            </div>
            <div>
              <input
                aria-required="true"
                aria-label="Your phone number"
                aria-invalid={!!state.fieldErrors?.phone?.[0]}
                aria-describedby={
                  state.fieldErrors?.phone?.[0] ? "phone-error" : undefined
                }
                type="tel"
                name="phone"
                placeholder="Your Phone Number"
                value={formFields.phone}
                onChange={handleChange}
                className="p-4 w-full border border-text focus:outline-0 hover:border-accent1 focus:border-accent1"
              />
              {state.fieldErrors?.phone?.[0] && (
                <p id="phone-error" className="mt-2 text-accent1">
                  {state.fieldErrors.phone[0]}
                </p>
              )}
            </div>
            <div className="col-span-2">
              <textarea
                aria-label="Your comment"
                aria-invalid={!!state.fieldErrors?.content?.[0]}
                aria-describedby={
                  state.fieldErrors?.content?.[0] ? "content-error" : undefined
                }
                name="content"
                id="content"
                placeholder="Your Comment"
                value={formFields.content}
                onChange={handleChange}
                className="p-4 w-full border border-text hover:border-accent1 focus:outline-0 focus:border-accent1 min-h-50"
              ></textarea>
              {state.fieldErrors?.content?.[0] && (
                <p id="content-error" className="text-accent1">
                  {state.fieldErrors.content[0]}
                </p>
              )}
            </div>
            <div className="col-span-2 grid grid-cols-2 w-full items-center">
              <p
                role="status"
                className={`${state.success ? "text-text" : "text-accent1"}`}
              >
                {state.message}
              </p>

              <Button type="submit" className="col-start-2 justify-self-end">
                {isPending ? "Reserving" : "Reserve"}
              </Button>
            </div>
          </div>
          <input
            type="hidden"
            name="date"
            value={selectedEvent ? selectedEvent.date : ""}
          />
        </form>
      </section>
    </>
  );
};

export default BookingForm;
