import * as z from "zod";
export const Email = z.object({
  email: z.email("Please enter a valid email"),
});

export const initialEmail = {
  email: "",
};
