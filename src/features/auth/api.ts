import { type AuthUser } from "@/shared/hooks/use-auth";
import { MOCK_MODE, mockDelay } from "@/shared/mocks/config";
import AsyncStorage from "@react-native-async-storage/async-storage";
const SESSION_KEY = "auth.session";

const users = [
  {
    username: "claude.monet",
    email: "claude@giverny.fr",
    password: "monet1234",
  },
];

export async function signIn(email: string, password: string) {
  // TODO: wire to Firebase (B8-01)
  await mockDelay();
  if (MOCK_MODE === "error")
    throw {
      code: "auth/network-request-failed",
    };

  const found = users.find((u) => u.email === email && u.password === password);
  if (!found)
    throw {
      code: "auth/invalid-credential",
    };

  const { password: _, ...user } = found;
  await AsyncStorage.setItem(SESSION_KEY, JSON.stringify(user));
  return user;
}

export async function signUp({
  username,
  email,
  password,
}: {
  username: string;
  email: string;
  password: string;
}) {
  // TODO: wire to Firebase (B8-01)
  await mockDelay();
  if (MOCK_MODE === "error")
    throw {
      code: "auth/network-request-failed",
    };

  const found = users.find((u) => u.email === email);
  if (found)
    throw {
      code: "auth/email-already-in-use",
    };
  const newUser = { username, email, password };

  users.push(newUser);
  const { password: _, ...user } = newUser;
  await AsyncStorage.setItem(SESSION_KEY, JSON.stringify(user));
  return user;
}

export async function signOut() {
  // TODO: wire to Firebase (B8-01)
  await mockDelay();
  await AsyncStorage.removeItem(SESSION_KEY);
}

export async function getSession(): Promise<AuthUser | null> {
  // TODO: wire to Firebase (B8-01)
  const session = await AsyncStorage.getItem(SESSION_KEY);
  if (!session) return null;
  return JSON.parse(session);
}
