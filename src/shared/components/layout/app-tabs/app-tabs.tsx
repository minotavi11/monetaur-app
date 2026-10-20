import { Tabs } from "expo-router";
import { PlatformPressable } from "expo-router/react-navigation";
import { useThemeColor } from "heroui-native";
import type { ReactNode } from "react";
import { useSafeAreaInsets } from "react-native-safe-area-context";

export function AppTabs({ children }: { children: ReactNode }) {
  const [foreground, muted, background] = useThemeColor([
    "foreground",
    "muted",
    "background",
  ]);
  const insets = useSafeAreaInsets().bottom;

  return (
    <Tabs
      backBehavior="initialRoute"
      screenOptions={{
        headerShown: false,
        tabBarShowLabel: false,
        tabBarActiveTintColor: foreground,
        tabBarInactiveTintColor: muted,
        tabBarStyle: {
          backgroundColor: background,
          height: 56 + insets,
          borderTopWidth: 0,
          elevation: 0,
          shadowOpacity: 0,
        },
        tabBarButton: (props) => (
          <PlatformPressable
            {...props}
            pressColor="transparent"
            pressOpacity={1}
          />
        ),
      }}
    >
      {children}
    </Tabs>
  );
}
