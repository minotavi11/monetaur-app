import { AppTabs, FilledHouse, TabAvatar } from "@/shared/components";
import { Tabs } from "expo-router";
import { Heart, House } from "lucide-react-native";

export default function TabsLayout() {
  return (
    <AppTabs>
      <Tabs.Screen
        name="index"
        options={{
          tabBarAccessibilityLabel: "Home",
          tabBarIcon: ({ color, focused }) =>
            focused ? (
              <FilledHouse color={color} />
            ) : (
              <House color={color} size={24} />
            ),
        }}
      />
      <Tabs.Screen
        name="saved"
        options={{
          tabBarAccessibilityLabel: "Saved",
          tabBarIcon: ({ color, focused }) => (
            <Heart
              color={color}
              size={focused ? 28 : 24}
              fill={focused ? color : "none"}
            />
          ),
        }}
      />
      <Tabs.Screen
        name="profile"
        options={{
          tabBarAccessibilityLabel: "Profile",
          tabBarIcon: ({ focused }) => <TabAvatar focused={focused} />,
        }}
      />
    </AppTabs>
  );
}
