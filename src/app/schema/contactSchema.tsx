import * as z from "zod";
export const Contact = z.object({
  name: z
    .string()
    .nonempty("Enter your name")
    .regex(
      /^[\p{L}\p{M}]+(?:[ '’-][\p{L}\p{M}]+)*$/u,
      "Name can't contain numbers or special characters",
    )
    .trim(),
  email: z.email("Please enter a valid email"),
  content: z.string().trim().min(10, "Write a descriptive message"),
  date: z.iso.datetime(),
});

export const initialContactForm = {
  name: "",
  email: "",
  content: "",
  date: "",
};
