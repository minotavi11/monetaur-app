import { router } from "expo-router";
import { useThemeColor } from "heroui-native";
import { ChevronLeft } from "lucide-react-native";
import { Pressable } from "react-native";
type BackButtonProps = {
  onPress?: () => void;
};

export function BackButton({ onPress }: BackButtonProps) {
  const [foregroundColor] = useThemeColor(["foreground"]);
  return (
    <Pressable
      className="size-11 items-center justify-center rounded-full active:bg-default -ml-1.5"
      onPress={onPress ?? router.back}
      accessibilityRole="button"
      accessibilityLabel="Back"
    >
      <ChevronLeft size={24} color={foregroundColor} />
    </Pressable>
  );
}
