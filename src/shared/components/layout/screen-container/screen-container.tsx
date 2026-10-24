import { type ReactNode } from "react";
import { ScrollView, View } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";

export type ScreenContainerProps = {
  children: ReactNode;
  scrollable?: boolean;
  centered?: boolean;
  padded?: boolean;
  edges?: ("top" | "bottom")[];
};
export function ScreenContainer({
  children,
  scrollable = false,
  centered = false,
  padded = true,
  edges = ["top", "bottom"],
}: ScreenContainerProps) {
  const insets = useSafeAreaInsets();
  return scrollable ? (
    <ScrollView
      className={`bg-background`}
      keyboardShouldPersistTaps="handled"
      contentContainerClassName={`grow ${padded ? "px-4" : ""} ${centered ? "justify-center" : ""}`}
      contentContainerStyle={{
        paddingTop: edges.includes("top") ? insets.top : 0,
        paddingBottom: edges.includes("bottom") ? insets.bottom : 0,
      }}
    >
      {children}
    </ScrollView>
  ) : (
    <View
      style={{
        paddingTop: edges.includes("top") ? insets.top : 0,
        paddingBottom: edges.includes("bottom") ? insets.bottom : 0,
      }}
      className={`bg-background ${padded ? "px-4" : ""} flex-1 ${centered ? "justify-center" : ""}`}
    >
      {children}
    </View>
  );
}
