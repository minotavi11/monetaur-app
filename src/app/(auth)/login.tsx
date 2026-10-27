import { useLoginForm } from "@/features/auth/use-login-form";
import {
  Button,
  FormError,
  FormField,
  Logo,
  ScreenContainer,
} from "@/shared/components";
import { useSelector } from "@tanstack/react-form";
import { router } from "expo-router";
import { useRef } from "react";
import { Text, TextInput, View } from "react-native";

export default function Login() {
  const form = useLoginForm();
  const passwordRef = useRef<TextInput>(null);
  const isSubmitting = useSelector(form.store, (s) => s.isSubmitting);
  const canSubmit = useSelector(form.store, (s) => s.canSubmit);
  const formError = useSelector(
    form.store,
    (s) => s.errorMap.onServer as string | undefined,
  );

  return (
    <ScreenContainer scrollable centered>
      <View className="items-center">
        <Logo size="auth" />
        <Text className="typo-body text-muted mt-1">
          Your personal art gallery
        </Text>
      </View>

      <View className="mt-8">
        <form.Field name="email">
          {(field) => (
            <FormField
              field={field}
              label="Email"
              placeholder="you@example.com"
              keyboardType="email-address"
              autoCapitalize="none"
              autoComplete="email"
              returnKeyType="next"
              onSubmitEditing={() => passwordRef.current?.focus()}
              isDisabled={isSubmitting}
              submitBehavior="submit"
            />
          )}
        </form.Field>
      </View>

      <View className="mt-4">
        <form.Field name="password">
          {(field) => (
            <FormField
              ref={passwordRef}
              field={field}
              label="Password"
              placeholder="Your password"
              autoCapitalize="none"
              autoComplete="password"
              returnKeyType="go"
              onSubmitEditing={form.handleSubmit}
              isDisabled={isSubmitting}
              secureToggle
            />
          )}
        </form.Field>
      </View>

      <FormError message={formError} />

      <Button
        fullWidth
        className="mt-6"
        onPress={isSubmitting ? undefined : form.handleSubmit}
        isLoading={isSubmitting}
        isDisabled={!canSubmit}
      >
        Log in
      </Button>

      <Text
        className="typo-body text-foreground mt-6 text-center"
        onPress={() => router.push("/register")}
        accessibilityRole="link"
      >
        Don&apos;t have an account?{" "}
        <Text className="typo-body-strong">Sign up</Text>
      </Text>
    </ScreenContainer>
  );
}
