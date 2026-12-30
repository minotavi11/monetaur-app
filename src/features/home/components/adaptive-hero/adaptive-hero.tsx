import { type HomeMode } from "@/features/home/home-mode";
import { getMovementById } from "@/shared/data/movements";
import { artistOfTheDay } from "@/shared/utils/artist-of-the-day";
import { formatLifespan, formatMovementRange } from "@/shared/utils/format";
import { Text } from "react-native";
import Animated, {
  Extrapolation,
  interpolate,
  type SharedValue,
  useAnimatedStyle,
} from "react-native-reanimated";
export type AdaptiveHeroProps = {
  mode: HomeMode;
  scrollY?: SharedValue<number>;
};
export function AdaptiveHero({ mode, scrollY }: AdaptiveHeroProps) {
  const heroStyle = useAnimatedStyle(() => {
    const y = scrollY?.get() ?? 0;
    return {
      opacity: interpolate(y, [0, 80], [1, 0], Extrapolation.CLAMP),
      transform: [
        { translateY: interpolate(y, [0, 80], [0, -20], Extrapolation.CLAMP) },
      ],
    };
  });
  if (mode.kind === "movement") {
    const movement = getMovementById(mode.movementId);
    if (!movement) return null;
    return (
      <Animated.View style={heroStyle} className="pt-4 gap-1">
        <Text className="tracking-[0.6px] typo-caption-strong text-muted">
          MOVEMENT
        </Text>
        <Text className="typo-display text-foreground">{movement.name}</Text>
        <Text className="typo-body text-muted">
          {formatMovementRange(movement.startYear, movement.endYear)}
        </Text>
      </Animated.View>
    );
  }

  if (mode.kind !== "artistOfTheDay") {
    //TODO: other modes (B3-06)
    return null;
  }
  const artist = artistOfTheDay();
  return (
    <Animated.View style={heroStyle} className="pt-4 gap-1">
      <Text className="tracking-[0.6px] typo-caption-strong text-muted">
        ARTIST OF THE DAY
      </Text>
      <Text className="typo-display text-foreground">{artist.name}</Text>
      <Text className="typo-body text-muted">
        {formatLifespan(artist.birthYear, artist.deathYear)}
        {" · "}
        {artist.movementName}
      </Text>
    </Animated.View>
  );
}
