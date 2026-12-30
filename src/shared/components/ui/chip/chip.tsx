import { useThemeColor } from "heroui-native";
import { X } from "lucide-react-native";
import { Pressable, Text, View } from "react-native";
export type ChipProps = { label: string; onRemove: () => void };
export function Chip({ label, onRemove }: ChipProps) {
  const chipColor = useThemeColor("background");
  return (
    <View className="h-8 flex-row items-center rounded-full bg-foreground pl-3 pr-1 gap-1">
      <Text className="typo-caption-strong text-background">{label}</Text>
      <Pressable
        accessibilityRole="button"
        accessibilityLabel={`Remove ${label}`}
        className="size-6 items-center justify-center rounded-full"
        hitSlop={10}
        onPress={onRemove}
      >
        <X color={chipColor} size={16}></X>
      </Pressable>
    </View>
  );
}
