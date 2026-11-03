import { type ArtworkListItem } from "@/shared/schemas/artwork";
import { useThemeColor } from "heroui-native";
import { Heart } from "lucide-react-native";
import { Pressable } from "react-native";

type Props = {
  artwork: ArtworkListItem;
  dimensions: {
    width: number;
    height: number;
  };
  size?: number;
  movementContext?: string;
  onPress?: () => void;
};

export function HeartButton({
  size = 24,
  dimensions,
  artwork,
  movementContext,
}: Props) {
  const outline = useThemeColor("foreground");
  const color = useThemeColor("accent");
  const saved = false;

  return (
    <Pressable className="size-11 items-center justify-center rounded-full">
      <Heart
        size={size}
        stroke={saved ? "none" : outline}
        fill={saved ? color : "none"}
      />
      s
    </Pressable>
  );
}
