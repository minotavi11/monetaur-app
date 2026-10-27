import { useAuth } from "@/shared/hooks/use-auth";
import { RegisterSchema } from "@/shared/schemas/auth";
import { useForm } from "@tanstack/react-form";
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
        if (!formApi.getFieldMeta("email")?.errorMap.onServer) return;
        formApi.setFieldMeta("email", (prev) => ({
          ...prev,
          errorMap: { ...prev.errorMap, onServer: undefined },
        }));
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
        // TODO: replace with mapAuthError (B2-03)
        if ((error as { code?: string }).code === "auth/email-already-in-use") {
          formApi.setFieldMeta("email", (prev) => ({
            ...prev,
            errorMap: {
              ...prev.errorMap,
              onServer: "An account with this email already exists.",
            },
          }));
        }
      }
    },
  });
}
