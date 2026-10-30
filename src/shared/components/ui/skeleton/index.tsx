import { Skeleton as HeroSkeleton } from "heroui-native";
import { type ComponentProps } from "react";
import { type DimensionValue } from "react-native";
export type SkeletonProps = Omit<
  ComponentProps<typeof HeroSkeleton>,
  "variant"
> & {
  width?: DimensionValue;
  height?: DimensionValue;
  radius?: "md" | "full";
};
export function Skeleton({
  width,
  height,
  radius = "md",
  className,
  ...rest
}: SkeletonProps) {
  const radii = {
    md: "rounded-md",
    full: "rounded-full",
  } as const;

  const r = radii[radius];
  return (
    <HeroSkeleton
      {...rest}
      variant="pulse"
      className={`bg-default ${r} ${className ?? ""}`}
      style={{ width, height }}
    />
  );
}
