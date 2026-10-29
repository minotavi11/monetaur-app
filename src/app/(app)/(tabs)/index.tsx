import { useArtistWorks } from "@/features/artworks";
import { ArtworkFeedCard } from "@/features/artworks/components";
import { AdaptiveHero } from "@/features/home/components";
import { ScreenContainer } from "@/shared/components";
import { artistOfTheDay } from "@/shared/utils/artist-of-the-day";
import { FlashList } from "@shopify/flash-list";
import { View } from "react-native";
export default function Home() {
  const artist = artistOfTheDay();
  const { data } = useArtistWorks(artist.id);
  const works = data?.pages.flatMap((page) => page.items) ?? [];
  return (
    <ScreenContainer edges={["top"]}>
      <FlashList
        ListHeaderComponent={
          <View className="py-4">
            <AdaptiveHero mode={{ kind: "artistOfTheDay" }} />
            {/* TODO:Search bar here (B3-04) */}
          </View>
        }
        ItemSeparatorComponent={() => <View className="h-8" />}
        data={works}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => <ArtworkFeedCard artwork={item} />}
      />
    </ScreenContainer>
  );
}
