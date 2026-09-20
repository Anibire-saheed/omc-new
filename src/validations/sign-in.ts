import { z } from "zod";

export const signInSchema = z.object({
  username: z.string().trim().min(1, "Please enter your username."),
  password: z.string().refine((value) => value.trim().length > 0, {
    message: "Please enter your password.",
  }),
});

export type SignInValues = z.infer<typeof signInSchema>;
