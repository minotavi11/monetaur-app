import { useArtistWorks } from "@/features/artworks";
import {
  ArtworkFeedCard,
  FeedCardSkeleton,
} from "@/features/artworks/components";
import { AdaptiveHero } from "@/features/home/components";
import { Button, EmptyState, ScreenContainer } from "@/shared/components";
import { artistOfTheDay } from "@/shared/utils/artist-of-the-day";
import { FlashList } from "@shopify/flash-list";
import { useThemeColor } from "heroui-native/hooks";
import { Spinner } from "heroui-native/spinner";
import { CloudOff, ImageOff } from "lucide-react-native";
import { Text, View } from "react-native";
export default function Home() {
  const artist = artistOfTheDay();
  const muted = useThemeColor("muted");
  const {
    data,
    isPending,
    isError,
    hasNextPage,
    isFetchingNextPage,
    isFetchNextPageError,
    fetchNextPage,
    refetch,
  } = useArtistWorks(artist.id);
  const works = data?.pages.flatMap((page) => page.items) ?? [];
  const loadMore = () => {
    if (hasNextPage && !isFetchingNextPage && !isFetchNextPageError)
      fetchNextPage();
  };
  const renderEmpty = () => {
    if (isPending) {
      return (
        <View className="gap-8">
          <FeedCardSkeleton variant="small" />
          <FeedCardSkeleton variant="large" />
        </View>
      );
    }
    if (isError) {
      return (
        <View
          className="mt-20"
          accessibilityRole="alert"
          accessibilityLiveRegion="assertive"
        >
          <EmptyState
            title="Couldn't load artworks"
            message="Check your connection and try again."
            action={{ label: "Try again", onPress: () => refetch() }}
            icon={<CloudOff color={muted} size={48} />}
          />
        </View>
      );
    }
    return (
      <View className="mt-20">
        <EmptyState
          title="Nothing here yet"
          message="Check back later."
          icon={<ImageOff color={muted} size={48} />}
        />
      </View>
    );
  };

  const renderFooter = () => {
    if (isFetchingNextPage) {
      return (
        <View className="items-center py-6">
          <Spinner color={muted} />
        </View>
      );
    }
    if (isFetchNextPageError) {
      return (
        <View className="flex-row items-center justify-center gap-2 py-6">
          <Text className="typo-body text-muted">Could not load more</Text>
          <Button variant="ghost" onPress={() => fetchNextPage()}>
            Try again
          </Button>
        </View>
      );
    }
    return null;
  };

  return (
    <ScreenContainer edges={["top"]}>
      <FlashList
        ListEmptyComponent={renderEmpty()}
        ListHeaderComponent={
          <View className="py-4">
            <AdaptiveHero mode={{ kind: "artistOfTheDay" }} />
            {/* TODO:Search bar here (B3-04) */}
          </View>
        }
        ListFooterComponent={renderFooter()}
        onEndReached={loadMore}
        onEndReachedThreshold={2}
        ItemSeparatorComponent={() => <View className="h-8" />}
        data={works}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => <ArtworkFeedCard artwork={item} />}
      />
    </ScreenContainer>
  );
}
