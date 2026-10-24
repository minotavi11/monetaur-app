import { Button, ScreenContainer } from "@/shared/components";
import { router } from "expo-router";
import { Text, View } from "react-native";

export default function Home() {
  return (
    <ScreenContainer edges={["top"]}>
      <View className="flex-1 items-center justify-center gap-4">
        <Text>Home</Text>
        {/* TODO: remove when the real screen lands (B3-01) */}
        <Button onPress={() => router.push("/artwork/Q9000001")}>
          Open artwork
        </Button>
      </View>
    </ScreenContainer>
  );
}
