import { useAuth } from "@/shared/hooks/use-auth";
import { LoginSchema } from "@/shared/schemas/auth";
import { useForm } from "@tanstack/react-form";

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
        if (!formApi.getFieldMeta("password")?.errorMap.onServer) return;
        formApi.setFieldMeta("password", (prev) => ({
          ...prev,
          errorMap: { ...prev.errorMap, onServer: undefined },
        }));
      },
    },
    onSubmit: async ({ value, formApi }) => {
      try {
        await signIn(value.email, value.password);
      } catch (error) {
        // TODO: replace with mapAuthError (B2-03)
        if ((error as { code?: string }).code === "auth/invalid-credential") {
          formApi.setFieldMeta("password", (prev) => ({
            ...prev,
            errorMap: {
              ...prev.errorMap,
              onServer: "Email or password is incorrect.",
            },
          }));
        }
      }
    },
  });
}
