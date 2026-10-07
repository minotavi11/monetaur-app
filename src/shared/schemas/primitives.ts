import { z } from "zod";

export const Email = z.email({ error: "Enter a valid email" });

export const Password = z.string().min(8, { error: "At least 8 characters" });

export const RequiredPassword = z
  .string()
  .min(1, { error: "Enter your password" });

export const Username = z
  .string()
  .trim()
  .min(3, { error: "At least 3 characters" })
  .max(20, { error: "At most 20 characters" })
  .regex(/^[a-zA-Z0-9_.]+$/, {
    error: "Only letters, numbers, _ and .",
  });

export const SearchQuery = z
  .string()
  .trim()
  .min(2, { error: "Type at least 2 characters" })
  .max(60, { error: "At most 60 characters" });

export const Qid = z.string().regex(/^Q\d+$/, { error: "Invalid id" });
