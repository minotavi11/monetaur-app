import { Button } from "heroui-native";
import { House } from "lucide-react-native";
import { Text, View } from "react-native";

export default function Home() {
  return (
    <View className="flex-1 items-center justify-center bg-red-500">
      <Text>Edit src/app/(app)/(tabs)/index.tsx to edit this screen.</Text>
      <House size={24} color="black" />
      <Button onPress={() => console.log("Pressed!")}>Get Started</Button>
    </View>
  );
}
