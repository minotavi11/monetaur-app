import { Text } from "react-native";

type FormErrorProps = {
  message?: string;
};
export function FormError({ message }: FormErrorProps) {
  if (!message) return null;
  return (
    <Text
      className="typo-caption text-danger text-center"
      accessibilityLiveRegion="polite"
    >
      {message}
    </Text>
  );
}
