import { useInfiniteQuery } from "@tanstack/react-query";
import { getArtistWorks } from "../api";

export function useArtistWorks(artistId: string) {
  return useInfiniteQuery({
    queryKey: ["artistWorks", artistId],
    initialPageParam: 0,
    queryFn: ({ pageParam }) => getArtistWorks({ artistId, page: pageParam }),
    getNextPageParam: (lastPage, _allPages, lastPageParam) =>
      lastPage.hasMore ? lastPageParam + 1 : undefined,
  });
}
