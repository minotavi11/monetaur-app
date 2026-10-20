import { useThemeColor } from "heroui-native";
import Svg, { Path } from "react-native-svg";

import type { ColorValue } from "react-native";

type Props = { color: ColorValue; size?: number };

export function FilledHouse({ color, size = 28 }: Props) {
  const background = useThemeColor("background");

  return (
    <Svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      stroke={color}
      strokeWidth={2}
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <Path
        d="M3 10a2 2 0 0 1 .709-1.528l7-6a2 2 0 0 1 2.582 0l7 6A2 2 0 0 1 21 10v9a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"
        fill={color}
      />
      <Path d="M15 21v-8a1 1 0 0 0-1-1h-4a1 1 0 0 0-1 1v8" fill={background} />
    </Svg>
  );
}
