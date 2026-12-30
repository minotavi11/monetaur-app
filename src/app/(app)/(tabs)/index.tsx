import { useArtistWorks, useMovementWorks } from "@/features/artworks";
import {
  ArtworkFeedCard,
  FeedCardSkeleton,
} from "@/features/artworks/components";
import { AdaptiveHero } from "@/features/home/components";
import { useHomeMode } from "@/features/home/hooks";
import {
  Button,
  EmptyState,
  MovementSheet,
  ScreenContainer,
  SearchBar,
} from "@/shared/components";
import { getMovementById } from "@/shared/data/movements";
import { ArtworkListItem } from "@/shared/schemas/artwork";
import { artistOfTheDay } from "@/shared/utils/artist-of-the-day";
import { FlashList, FlashListRef } from "@shopify/flash-list";
import { useThemeColor } from "heroui-native/hooks";
import { Spinner } from "heroui-native/spinner";
import { CloudOff, ImageOff } from "lucide-react-native";
import { useEffect, useRef, useState } from "react";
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
  const { mode, search, selectMovement, changeSearch, clearMovement } =
    useHomeMode();
  const muted = useThemeColor("muted");
  const scrollY = useSharedValue(0);
  const onScroll = useAnimatedScrollHandler({
    onScroll: (event) => {
      scrollY.set(event.contentOffset.y);
    },
  });
  const [isOpen, setIsOpen] = useState(false);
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
  const movementId = mode.kind === "movement" ? mode.movementId : "";
  const artistFeed = useArtistWorks(artist.id);
  const movementFeed = useMovementWorks(movementId);
  const feed = mode.kind === "movement" ? movementFeed : artistFeed;
  const {
    data,
    isPending,
    isError,
    hasNextPage,
    isFetchingNextPage,
    isFetchNextPageError,
    fetchNextPage,
    refetch,
  } = feed;
  const movement = getMovementById(movementId)?.name;
  const works = data?.pages.flatMap((page) => page.items) ?? [];

  const listRef = useRef<FlashListRef<ArtworkListItem>>(null);
  useEffect(() => {
    listRef.current?.scrollToOffset({ offset: 0, animated: true });
  }, [movementId]);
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
          message={
            mode.kind === "movement"
              ? "Try another movement."
              : "Check back later."
          }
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
          <Text className="typo-body text-muted">Couldn&apos;t load more.</Text>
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
          ref={listRef}
          maintainVisibleContentPosition={{ disabled: true }}
          onScroll={onScroll}
          ListEmptyComponent={renderEmpty()}
          ListHeaderComponent={
            <View className="gap-4 pt-4 pb-4">
              <AdaptiveHero scrollY={scrollY} mode={mode} />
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
          renderItem={({ item }) => (
            <ArtworkFeedCard artwork={item} movementContext={movementId} />
          )}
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
            onMovementClear={clearMovement}
            value={search}
            movement={movement}
            placeholder="Search artworks, artists, movements"
            onChangeText={changeSearch}
            onMovementPress={() => setIsOpen(true)}
          ></SearchBar>
        </Animated.View>
        <MovementSheet
          open={isOpen}
          onSelect={(id) => {
            if (id) {
              selectMovement(id);
            } else {
              clearMovement();
            }
          }}
          selectedId={movementId}
          onClose={() => setIsOpen(false)}
        ></MovementSheet>
      </View>
    </ScreenContainer>
  );
}
