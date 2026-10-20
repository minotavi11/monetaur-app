import { useAuth } from "@/shared/hooks/use-auth";
import { Image } from "expo-image";
import { useThemeColor } from "heroui-native";
import { View } from "react-native";

type Props = { focused: boolean };

// TODO: replace with Avatar (B6-01)
const DICEBEAR_URL = "https://api.dicebear.com/9.x/lorelei/png";

export function TabAvatar({ focused }: Props) {
  const { user } = useAuth();
  const placeholder = useThemeColor("default");

  return (
    <View
      className={`rounded-full border-2 p-0.5 ${
        focused ? "border-foreground" : "border-transparent"
      }`}
    >
      <Image
        source={`${DICEBEAR_URL}?seed=${user?.username ?? ""}&size=192`}
        style={{
          width: 28,
          height: 28,
          borderRadius: 14,
          backgroundColor: placeholder,
        }}
      />
    </View>
  );
}
