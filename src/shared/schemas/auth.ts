import { z } from "zod";
import { Email, Password, RequiredPassword, Username } from "./primitives";

export const LoginSchema = z.object({
  email: Email,
  password: RequiredPassword,
});

export type LoginInput = z.infer<typeof LoginSchema>;

export const RegisterSchema = z
  .object({
    username: Username,
    email: Email,
    password: Password,
    confirmPassword: z.string(),
  })
  .refine((data) => data.password === data.confirmPassword, {
    error: "Passwords don't match",
    path: ["confirmPassword"],
    when: () => true,
  });

export type RegisterInput = z.infer<typeof RegisterSchema>;

export const DeleteAccountSchema = z.object({
  password: RequiredPassword,
});

export type DeleteAccountInput = z.infer<typeof DeleteAccountSchema>;

export const ChangePasswordSchema = z
  .object({
    currentPassword: RequiredPassword,
    newPassword: Password,
    confirmPassword: z.string(),
  })
  .refine((data) => data.newPassword === data.confirmPassword, {
    error: "Passwords don't match",
    path: ["confirmPassword"],
  })
  .refine((data) => data.currentPassword !== data.newPassword, {
    error: "Choose a different password",
    path: ["newPassword"],
  });

export type ChangePasswordInput = z.infer<typeof ChangePasswordSchema>;
