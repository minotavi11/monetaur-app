import { useSavedIds } from "@/shared/hooks/use-saved-ids";
import { type ArtworkListItem } from "@/shared/schemas/artwork";
import { useThemeColor } from "heroui-native";
import { Heart } from "lucide-react-native";
import { Pressable } from "react-native";
import Animated, {
  Easing,
  useAnimatedStyle,
  useSharedValue,
  withSequence,
  withTiming,
} from "react-native-reanimated";
type Props = {
  artwork: ArtworkListItem;
  dimensions: {
    width: number;
    height: number;
  } | null;
  size?: number;
  movementContext?: string;
};

export function HeartButton({
  size = 24,
  dimensions,
  artwork,
  movementContext,
}: Props) {
  const { isSaved, save, unsave } = useSavedIds();
  const outline = useThemeColor("foreground");
  const color = useThemeColor("accent");
  const saved = isSaved(artwork.id);
  const scale = useSharedValue(1);
  const bumpStyle = useAnimatedStyle(() => ({
    transform: [{ scale: scale.get() }],
  }));

  const playBump = () => {
    scale.set(
      withSequence(
        withTiming(1.2, { duration: 100, easing: Easing.out(Easing.quad) }),
        withTiming(1, { duration: 100, easing: Easing.out(Easing.quad) }),
      ),
    );
  };
  const toggle = () => {
    if (!dimensions) return;
    if (saved) {
      playBump();
      unsave(artwork.id);
    } else {
      playBump();
      save(artwork, dimensions, movementContext);
    }
  };

  return (
    <Pressable
      disabled={!dimensions}
      accessibilityRole="button"
      accessibilityLabel={saved ? "Unsave" : "Save"}
      onPress={toggle}
      className="size-11 items-center justify-center rounded-full"
    >
      <Animated.View style={bumpStyle}>
        <Heart
          size={size}
          color={saved ? color : outline}
          fill={saved ? color : "none"}
        />
      </Animated.View>
    </Pressable>
  );
}
