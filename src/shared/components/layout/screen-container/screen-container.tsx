import { type ReactNode } from "react";
import { ScrollView, View } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";

export type ScreenContainerProps = {
  children: ReactNode;
  scrollable?: boolean;
  centered?: boolean;
  padded?: boolean;
};
export function ScreenContainer({
  children,
  scrollable = false,
  centered = false,
  padded = true,
}: ScreenContainerProps) {
  const insets = useSafeAreaInsets();
  return scrollable ? (
    <ScrollView
      className={`bg-background`}
      keyboardShouldPersistTaps="handled"
      contentContainerClassName={`grow ${padded ? "px-4" : ""} ${centered ? "justify-center" : ""}`}
      contentContainerStyle={{
        paddingTop: insets.top,
        paddingBottom: insets.bottom,
      }}
    >
      {children}
    </ScrollView>
  ) : (
    <View
      style={{ paddingTop: insets.top, paddingBottom: insets.bottom }}
      className={`bg-background ${padded ? "px-4" : ""} flex-1 ${centered ? "justify-center" : ""}`}
    >
      {children}
    </View>
  );
}
