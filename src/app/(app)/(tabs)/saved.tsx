import { router } from "expo-router";
import { Button } from "heroui-native";
import { Text, View } from "react-native";

export default function Saved() {
  return (
    <View className="flex-1 items-center justify-center gap-4">
      <Text>Saved</Text>
      {/* TODO: remove when the real screen lands (B5-01) */}
      <Button onPress={() => router.push("/artwork/Q9000001")}>
        Open artwork
      </Button>
    </View>
  );
}
