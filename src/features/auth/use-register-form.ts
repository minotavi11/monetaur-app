import { useAuth } from "@/shared/hooks/use-auth";
import { RegisterSchema } from "@/shared/schemas/auth";
import { useForm } from "@tanstack/react-form";
import { applyAuthError, clearAuthError, mapAuthError } from "./map-auth-error";
export function useRegisterForm() {
  const { signUp } = useAuth();
  return useForm({
    defaultValues: {
      email: "",
      password: "",
      confirmPassword: "",
      username: "",
    },
    validators: {
      onBlur: RegisterSchema,
      onChange: RegisterSchema,
      onSubmit: RegisterSchema,
    },
    listeners: {
      onChange: ({ formApi }) => {
        clearAuthError(formApi);
      },
    },
    onSubmit: async ({ value, formApi }) => {
      try {
        await signUp({
          email: value.email,
          password: value.password,
          username: value.username,
        });
      } catch (error) {
        applyAuthError(formApi, mapAuthError(error, "register"));
      }
    },
  });
}
