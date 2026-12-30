import { useInfiniteQuery } from "@tanstack/react-query";
import { getMovementWorks } from "../api";

export function useMovementWorks(movementId: string) {
  return useInfiniteQuery({
    queryKey: ["movementWorks", movementId],
    initialPageParam: 0,
    enabled: movementId !== "",
    queryFn: ({ pageParam }) =>
      getMovementWorks({ movementId, page: pageParam }),
    getNextPageParam: (lastPage, _allPages, lastPageParam) =>
      lastPage.hasMore ? lastPageParam + 1 : undefined,
  });
}
