import { type ReactNode } from "react";
import { Text, View } from "react-native";
import { Button } from "../button";
export type EmptyStateProps = {
  title: string;
  message: string;
  icon: ReactNode;
  action?: { label: string; onPress: () => void };
};

export function EmptyState({ title, message, icon, action }: EmptyStateProps) {
  return (
    <View className="items-center justify-center gap-2 px-8">
      {icon}
      <Text className="typo-title mt-2 text-center text-foreground">
        {title}
      </Text>
      <Text className="typo-body text-center text-muted" numberOfLines={2}>
        {message}
      </Text>
      {action && (
        <Button variant="ghost" className="mt-2" onPress={action.onPress}>
          {action.label}
        </Button>
      )}
    </View>
  );
}
