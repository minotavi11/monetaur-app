import { useAuth } from "@/shared/hooks/use-auth";
import { Button } from "heroui-native";
import { useState } from "react";
import { Text, View } from "react-native";

// TEMP: B1-06 auth test buttons, remove before closing the ticket
export default function Login() {
  const { signIn, signUp } = useAuth();
  const [result, setResult] = useState("");

  async function run(label: string, fn: () => Promise<unknown>) {
    setResult(`${label}: ...`);
    try {
      await fn();
      setResult(`${label}: OK`);
    } catch (e) {
      setResult(`${label}: ${(e as { code?: string }).code ?? String(e)}`);
    }
  }

  return (
    <View className="flex-1 items-center justify-center gap-4">
      <Text>Login</Text>
      <Button
        onPress={() =>
          run("Sign in", () => signIn("claude@giverny.fr", "monet1234"))
        }
      >
        Sign in (correct)
      </Button>
      <Button
        onPress={() =>
          run("Wrong password", () => signIn("claude@giverny.fr", "nope"))
        }
      >
        Sign in (wrong password)
      </Button>
      <Button
        onPress={() =>
          run("Existing email", () =>
            signUp({
              username: "test",
              email: "claude@giverny.fr",
              password: "test1234",
            }),
          )
        }
      >
        Sign up (existing email)
      </Button>
      <Text>{result}</Text>
    </View>
  );
}
