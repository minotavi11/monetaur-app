import { Button } from "heroui-native";
import { Text, View } from "react-native";

import { useAuth } from "@/shared/hooks/use-auth";

export default function Profile() {
  const { user, signOut } = useAuth();
  return (
    <View className="flex-1 items-center justify-center gap-4">
      <Text>Profile</Text>
      {/* TEMP: B1-06 auth test, remove before closing the ticket */}
      <Text>Signed in as {user?.username}</Text>
      <Button onPress={() => signOut()}>Sign out</Button>
    </View>
  );
}
