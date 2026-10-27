import { type AnyFormApi } from "@tanstack/react-form";

export type AuthErrorContext =
  "login" | "register" | "changePassword" | "deleteAccount";

export type AuthErrorResult = {
  target: "email" | "password" | "currentPassword" | "form";
  message: string;
};

const NETWORK: AuthErrorResult = {
  target: "form",
  message: "Couldn't connect. Try again.",
};
const TOO_MANY: AuthErrorResult = {
  target: "form",
  message: "Too many attempts. Try again later.",
};
const EMAIL_IN_USE: AuthErrorResult = {
  target: "email",
  message: "An account with this email already exists.",
};

const GENERIC: AuthErrorResult = {
  target: "form",
  message: "Something went wrong. Try again.",
};

const TABLE: Record<
  AuthErrorContext,
  Partial<Record<string, AuthErrorResult>>
> = {
  login: {
    "auth/invalid-credential": {
      target: "password",
      message: "Email or password is incorrect.",
    },
    "auth/too-many-requests": TOO_MANY,
    "auth/network-request-failed": NETWORK,
  },
  register: {
    "auth/too-many-requests": TOO_MANY,
    "auth/network-request-failed": NETWORK,
    "auth/email-already-in-use": EMAIL_IN_USE,
  },
  changePassword: {
    "auth/invalid-credential": {
      target: "currentPassword",
      message: "Current password is incorrect.",
    },
    "auth/network-request-failed": {
      target: "form",
      message: "Couldn't update your password. Try again.",
    },
  },
  deleteAccount: {
    "auth/invalid-credential": {
      target: "password",
      message: "Password is incorrect.",
    },
    "auth/network-request-failed": {
      message: "Couldn't delete your account. Try again.",
      target: "form",
    },
  },
};

export function mapAuthError(
  error: unknown,
  context: AuthErrorContext,
): AuthErrorResult {
  const code = (error as { code?: string })?.code ?? "";
  return TABLE[context][code] ?? GENERIC;
}

export function applyAuthError(formApi: AnyFormApi, result: AuthErrorResult) {
  if (result.target === "form") {
    formApi.setErrorMap({
      onServer: { form: result.message, fields: {} },
    });
    return;
  }

  formApi.setErrorMap({
    onServer: {
      form: undefined,
      fields: { [result.target]: result.message },
    },
  });
}

export function clearAuthError(formApi: AnyFormApi) {
  formApi.setErrorMap({ onServer: { fields: {} } });
}
