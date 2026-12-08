import * as z from "zod";
export const Email = z.object({
  email: z
    .string()
    .includes("@", "Enter a valid email")
    .trim()
    .min(1, "Enter your email"),
});

export const initialEmail = {
  email: "",
};
