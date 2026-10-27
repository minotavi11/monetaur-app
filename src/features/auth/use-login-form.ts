import { useAuth } from "@/shared/hooks/use-auth";
import { LoginSchema } from "@/shared/schemas/auth";
import { useForm } from "@tanstack/react-form";
import { applyAuthError, clearAuthError, mapAuthError } from "./map-auth-error";

export function useLoginForm() {
  const { signIn } = useAuth();
  return useForm({
    defaultValues: { email: "", password: "" },
    validators: {
      onBlur: LoginSchema,
      onChange: LoginSchema,
      onSubmit: LoginSchema,
    },
    listeners: {
      onChange: ({ formApi }) => {
        clearAuthError(formApi);
      },
    },
    onSubmit: async ({ value, formApi }) => {
      try {
        await signIn(value.email, value.password);
      } catch (error) {
        applyAuthError(formApi, mapAuthError(error, "login"));
      }
    },
  });
}
