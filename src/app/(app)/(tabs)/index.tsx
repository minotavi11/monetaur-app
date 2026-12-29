import { useArtistWorks } from "@/features/artworks";
import {
  ArtworkFeedCard,
  FeedCardSkeleton,
} from "@/features/artworks/components";
import { AdaptiveHero } from "@/features/home/components";
import {
  Button,
  EmptyState,
  ScreenContainer,
  SearchBar,
} from "@/shared/components";
import { ArtworkListItem } from "@/shared/schemas/artwork";
import { artistOfTheDay } from "@/shared/utils/artist-of-the-day";
import { FlashList } from "@shopify/flash-list";
import { useThemeColor } from "heroui-native/hooks";
import { Spinner } from "heroui-native/spinner";
import { CloudOff, ImageOff } from "lucide-react-native";
import { useState } from "react";
import { Text, View } from "react-native";
import Animated, {
  Extrapolation,
  interpolate,
  useAnimatedScrollHandler,
  useAnimatedStyle,
  useSharedValue,
} from "react-native-reanimated";

const FeedList = Animated.createAnimatedComponent(FlashList<ArtworkListItem>);

export default function Home() {
  const barTop = useSharedValue(0);
  const artist = artistOfTheDay();
  const [search, setSearch] = useState("");
  const muted = useThemeColor("muted");
  const scrollY = useSharedValue(0);
  const onScroll = useAnimatedScrollHandler({
    onScroll: (event) => {
      scrollY.set(event.contentOffset.y);
    },
  });
  const stripStyle = useAnimatedStyle(() => ({
    transform: [{ translateY: Math.max(barTop.get() - scrollY.get(), 0) }],
  }));
  const shadowStyle = useAnimatedStyle(() => {
    const pinAt = barTop.get();
    return {
      opacity: interpolate(
        scrollY.get(),
        [pinAt - 8, pinAt],
        [0, 1],
        Extrapolation.CLAMP,
      ),
    };
  });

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
      <View className="flex-1">
        <FeedList
          onScroll={onScroll}
          ListEmptyComponent={renderEmpty()}
          ListHeaderComponent={
            <View className="gap-4 pt-4 pb-4">
              <AdaptiveHero
                scrollY={scrollY}
                mode={{ kind: "artistOfTheDay" }}
              />
              <View
                className="h-16"
                onLayout={(e) => barTop.set(e.nativeEvent.layout.y)}
              />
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
        <Animated.View
          style={stripStyle}
          className="absolute inset-x-0 top-0 -mx-4 h-16 justify-center bg-background px-4"
        >
          <Animated.View
            style={shadowStyle}
            className="absolute inset-0 bg-background shadow-floating"
          />
          <SearchBar
            value={search}
            placeholder="Search artworks, artists, movements"
            onChangeText={setSearch}
            onMovementPress={() => {
              // TODO: open MovementSheet (B3-05)
            }}
          ></SearchBar>
        </Animated.View>
      </View>
    </ScreenContainer>
  );
}
