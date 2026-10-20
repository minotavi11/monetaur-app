import { useLocalSearchParams } from "expo-router";
import { Text, View } from "react-native";

export default function Artwork() {
  const { id } = useLocalSearchParams<{ id: string }>();

  return (
    <View className="flex-1 items-center justify-center gap-4">
      <Text>{id}</Text>
      {/* TODO: remove when the real screen lands (B3-01) */}
    </View>
  );
}
