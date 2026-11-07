import { useThemeColor } from "heroui-native";
import { Heart } from "lucide-react-native";
import { type ReactNode } from "react";
import { View } from "react-native";
import { Gesture, GestureDetector } from "react-native-gesture-handler";
import Animated, {
  Easing,
  useAnimatedStyle,
  useSharedValue,
  withDelay,
  withSequence,
  withTiming,
} from "react-native-reanimated";

type Props = {
  onDoubleTap: () => void;
  onPress: () => void;
  children: ReactNode;
};

export function DoubleTapHeart({ onDoubleTap, onPress, children }: Props) {
  const white = useThemeColor("accent-foreground");
  const opacity = useSharedValue(0);
  const scale = useSharedValue(0);

  const burstStyle = useAnimatedStyle(() => ({
    opacity: opacity.get(),
    transform: [{ scale: scale.get() }],
  }));

  const playBurst = () => {
    opacity.set(
      withSequence(
        withTiming(1, { duration: 0 }),
        withDelay(400, withTiming(0, { duration: 200 })),
      ),
    );
    scale.set(
      withSequence(
        withTiming(0, { duration: 0 }),
        withTiming(1.2, { duration: 150, easing: Easing.out(Easing.quad) }),
        withTiming(1, { duration: 100, easing: Easing.out(Easing.quad) }),
      ),
    );
  };

  const doubleTap = Gesture.Tap()
    .numberOfTaps(2)
    .runOnJS(true)
    .onEnd(() => {
      playBurst();
      onDoubleTap();
    });
  const singleTap = Gesture.Tap()
    .runOnJS(true)
    .onEnd(() => onPress());

  return (
    <GestureDetector gesture={Gesture.Exclusive(doubleTap, singleTap)}>
      <View>
        {children}
        <View
          pointerEvents="none"
          className="absolute inset-0 items-center justify-center"
        >
          <Animated.View style={burstStyle}>
            <Heart size={96} color={white} fill={white} />
          </Animated.View>
        </View>
      </View>
    </GestureDetector>
  );
}
