import { useRegisterForm } from "@/features/auth/use-register-form";
import {
  BackButton,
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

export default function Register() {
  const form = useRegisterForm();
  const passwordRef = useRef<TextInput>(null);
  const emailRef = useRef<TextInput>(null);
  const confirmPasswordRef = useRef<TextInput>(null);
  const isSubmitting = useSelector(form.store, (s) => s.isSubmitting);
  const canSubmit = useSelector(form.store, (s) => s.canSubmit);
  const formError = useSelector(
    form.store,
    (s) => s.errorMap.onServer as string | undefined,
  );

  return (
    <ScreenContainer scrollable>
      <BackButton />
      <View className="items-center">
        <Logo size="auth" />
        <Text className="typo-body text-muted mt-1">Create your account</Text>
      </View>
      <View className="mt-6">
        <form.Field name="username">
          {(field) => (
            <FormField
              field={field}
              label="Username"
              autoCapitalize="none"
              helperText="3–20 characters: letters, numbers, _ and ."
              autoComplete="username"
              returnKeyType="next"
              onSubmitEditing={() => emailRef.current?.focus()}
              isDisabled={isSubmitting}
              submitBehavior="submit"
            />
          )}
        </form.Field>
      </View>

      <View className="mt-4">
        <form.Field name="email">
          {(field) => (
            <FormField
              ref={emailRef}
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
              placeholder="Create a password"
              helperText="At least 8 characters"
              autoCapitalize="none"
              autoComplete="new-password"
              returnKeyType="next"
              submitBehavior="submit"
              onSubmitEditing={() => confirmPasswordRef.current?.focus()}
              isDisabled={isSubmitting}
              secureToggle
            />
          )}
        </form.Field>
      </View>

      <View className="mt-4">
        <form.Field name="confirmPassword">
          {(field) => (
            <FormField
              ref={confirmPasswordRef}
              field={field}
              label="Confirm Password"
              placeholder="Repeat your password"
              autoCapitalize="none"
              autoComplete="new-password"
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
        Create account
      </Button>

      <Text
        className="typo-body text-foreground mt-6 text-center"
        onPress={() => router.dismissTo("/login")}
        accessibilityRole="link"
      >
        Already have an account?{" "}
        <Text className="typo-body-strong">Log in</Text>
      </Text>
    </ScreenContainer>
  );
}
