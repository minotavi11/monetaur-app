import { Skeleton } from "@/shared/components";
import { View } from "react-native";
export type FeedCardSkeletonProps = {
  variant?: "small" | "large";
};

export function FeedCardSkeleton({ variant = "small" }: FeedCardSkeletonProps) {
  const variants = {
    small: {
      image: 252,
      title: 196,
      meta: 124,
    },
    large: {
      image: 380,
      title: 236,
      meta: 112,
    },
  } as const;

  const v = variants[variant];
  return (
    <View>
      <Skeleton width="100%" height={v.image} />

      <View className="mt-2 flex-row items-start justify-between gap-2">
        <View className="gap-0.5">
          <View className="h-5.5 justify-center">
            <Skeleton width={v.title} height={16} radius="full" />
          </View>
          <View className="h-4 justify-center">
            <Skeleton width={v.meta} height={12} radius="full" />
          </View>
        </View>

        <Skeleton width={24} height={24} radius="full" />
      </View>
    </View>
  );
}
