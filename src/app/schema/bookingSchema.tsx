import { error } from "console";
import * as z from "zod";
// AI brugt til at finde rigtigt regex til name
export const Booking = z.object({
  name: z
    .string()
    .nonempty("Enter your name")
    .trim()
    .regex(
      /^[\p{L}\p{M}]+(?:[ '’-][\p{L}\p{M}]+)*$/u,
      "Name can't contain numbers or special characters",
    ),
  email: z
    .string()
    .includes("@", "Enter a valid email")
    .trim()
    .min(1, "Enter your email"),
  table: z.coerce.number().min(1, "Choose a table number"),
  guests: z.coerce.number().min(1, "Enter number of guests"),
  eventId: z.coerce.number().min(1, "Choose an Event"),
  phone: z
    .string()
    .trim()
    .regex(/^\+?[0-9 ]{8,}$/, "Enter a valid phone number"),
  content: z.string().trim(),
  date: z.iso.datetime({
    offset: true,
    error: "Choose an valid date and time",
  }),
});

export const initialBookingForm = {
  name: "",
  email: "",
  table: "",
  guests: "",
  eventId: "",
  phone: "",
  content: "",
};
