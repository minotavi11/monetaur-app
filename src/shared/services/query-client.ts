import AsyncStorage from "@react-native-async-storage/async-storage";
import { createAsyncStoragePersister } from "@tanstack/query-async-storage-persister";
import { type Query, QueryClient } from "@tanstack/react-query";

const SEVEN_DAYS = 1000 * 60 * 60 * 24 * 7;

export const queryClient = new QueryClient({
  defaultOptions: {
    queries: { gcTime: SEVEN_DAYS },
  },
});

export const persister = createAsyncStoragePersister({ storage: AsyncStorage });

export const persistOptions = {
  persister,
  maxAge: SEVEN_DAYS,
  dehydrateOptions: {
    shouldDehydrateQuery: (query: Query) => {
      return ["artistWorks", "movementWorks", "artwork"].includes(
        query.queryKey[0] as string,
      );
    },
  },
};
