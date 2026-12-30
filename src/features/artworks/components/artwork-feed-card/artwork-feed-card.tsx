import { DoubleTapHeart, HeartButton } from "@/shared/components";
import { useSavedIds } from "@/shared/hooks/use-saved-ids";
import { type ArtworkListItem } from "@/shared/schemas/artwork";
import { formatYear } from "@/shared/utils/format";
import { imageUrl } from "@/shared/utils/image-url";
import { Image } from "expo-image";
import { router } from "expo-router";
import { useThemeColor } from "heroui-native/hooks";
import { ImageOff } from "lucide-react-native";
import { useState } from "react";
import { Pressable, Text, View } from "react-native";
export type ArtworkFeedCardProps = {
  artwork: ArtworkListItem;
  movementContext?: string;
};

export function ArtworkFeedCard({
  artwork,
  movementContext,
}: ArtworkFeedCardProps) {
  const [size, setSize] = useState<{ width: number; height: number } | null>(
    null,
  );
  const ratio = size ? size.width / size.height : 4 / 5;
  const details = [artwork.artistName, formatYear(artwork.year)];
  const detailsString = details.filter(Boolean).join(" · ");
  const [failed, setFailed] = useState(false);
  const muted = useThemeColor("muted");
  const { isSaved, save } = useSavedIds();
  const openArtwork = () =>
    router.push({
      pathname: "/artwork/[id]",
      params: { id: artwork.id },
    });

  // TODO: add Api-User-Agent header to the image source (B7-06)
  return (
    <View>
      {failed ? (
        <Pressable onPress={openArtwork}>
          <View
            className="items-center justify-center rounded-md bg-default"
            style={{ width: "100%", aspectRatio: 4 / 5 }}
          >
            <ImageOff color={muted} size={24} />
          </View>
        </Pressable>
      ) : (
        <DoubleTapHeart
          onPress={openArtwork}
          onDoubleTap={() => {
            if (!isSaved(artwork.id)) {
              if (!size) return;
              save(artwork, size, movementContext);
            }
          }}
        >
          <Image
            style={{ width: "100%", aspectRatio: ratio, borderRadius: 16 }}
            contentFit="contain"
            cachePolicy="memory-disk"
            source={imageUrl(artwork.imageUrl, 800)}
            onLoad={(e) =>
              setSize({ width: e.source.width, height: e.source.height })
            }
            onError={() => setFailed(true)}
          />
        </DoubleTapHeart>
      )}
      <View className="mt-2 flex-row items-start justify-between gap-2">
        <Pressable className="flex-1" onPress={openArtwork}>
          <View className="gap-0.5">
            <Text numberOfLines={2} className="typo-subtitle text-foreground">
              {artwork.title}
            </Text>
            <Text numberOfLines={1} className="typo-caption text-muted">
              {detailsString}
            </Text>
          </View>
        </Pressable>
        <View className="-mr-2.5">
          <HeartButton
            artwork={artwork}
            dimensions={failed ? null : size}
            movementContext={movementContext}
          />
        </View>
      </View>
    </View>
  );
}
