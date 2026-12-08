import * as z from "zod";
// AI brugt til at finde rigtigt regex til name
export const Comment = z.object({
  name: z
    .string()
    .trim()
    .min(1, "Enter your name")
    .regex(
      /^[\p{L}\p{M}]+(?:[ '’-][\p{L}\p{M}]+)*$/u,
      "Name can't contain numbers or special characters",
    ),
  email: z
    .string()
    .includes("@", "Enter a valid email")
    .trim()
    .min(1, "Enter your email"),
  content: z
    .string()
    .trim()
    .min(1, "Write a comment before posting.")
    .max(1000, "Your comment is too long. Keep it under 1000 characters."),
});

export const initialCommentForm = { name: "", email: "", content: "" };
