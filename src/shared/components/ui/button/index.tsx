import { Button as HeroButton, Spinner, useThemeColor } from "heroui-native";
import { type ComponentProps, type ReactNode } from "react";
import { View } from "react-native";

export type ButtonProps = Omit<
  ComponentProps<typeof HeroButton>,
  "variant" | "feedbackVariant" | "animation"
> & {
  variant?: "primary" | "secondary" | "ghost" | "destructive";
  isLoading?: boolean;
  isDisabled?: boolean;
  fullWidth?: boolean;
  icon?: ReactNode;
  children: ReactNode;
};
export function Button({
  variant = "primary",
  isLoading = false,
  isDisabled = false,
  fullWidth = false,
  icon,
  children,
  className,
  ...rest
}: ButtonProps) {
  const variants = {
    primary: {
      root: "bg-accent active:bg-accent-pressed",
      label: "text-accent-foreground",
      spinner: "accent-foreground",
    },
    secondary: {
      root: "bg-default active:bg-default-pressed",
      label: "text-foreground",
      spinner: "foreground",
    },
    ghost: {
      root: "bg-transparent active:bg-default",
      label: "text-foreground",
      spinner: "foreground",
    },
    destructive: {
      root: "bg-danger active:bg-accent-pressed",
      label: "text-accent-foreground",
      spinner: "accent-foreground",
    },
  } as const;

  const v = variants[variant];
  const spinnerColor = useThemeColor(v.spinner);
  return (
    <HeroButton
      {...rest}
      feedbackVariant="none"
      isDisabled={isDisabled || isLoading}
      className={`h-12 gap-2 rounded-full px-5 ${v.root} ${fullWidth ? "w-full" : ""} ${className ?? ""}`}
    >
      {icon && <View className={isLoading ? "opacity-0" : ""}>{icon}</View>}
      <HeroButton.Label
        className={`typo-button ${v.label} ${isLoading ? "opacity-0" : ""}`}
      >
        {children}
      </HeroButton.Label>
      {isLoading && <Spinner className="absolute" color={spinnerColor} />}
    </HeroButton>
  );
}
