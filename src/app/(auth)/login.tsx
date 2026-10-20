import { useAuth } from "@/shared/hooks/use-auth";
import { router } from "expo-router";
import { Button } from "heroui-native";
import { Text, View } from "react-native";

export default function Login() {
  const { signIn } = useAuth();
  const handleSignIn = async () => {
    await signIn("claude@giverny.fr", "monet1234");
  };

  return (
    <View className="flex-1 items-center justify-center gap-4">
      <Text>Login</Text>
      {/* TODO: remove when the real screen lands (B2-01) */}
      <Button onPress={handleSignIn}>SignIn</Button>
      <Button onPress={() => router.push("/register")}>Go to Register</Button>
    </View>
  );
}
