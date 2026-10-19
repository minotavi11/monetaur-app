import { AuthProvider } from "@/features/auth/auth-provider";

import { persistOptions, queryClient } from "@/shared/services/query-client";
import { PersistQueryClientProvider } from "@tanstack/react-query-persist-client";
import { HeroUINativeProvider } from "heroui-native";
import { type ReactNode } from "react";
import { GestureHandlerRootView } from "react-native-gesture-handler";

export function AppProviders({ children }: { children: ReactNode }) {
  return (
    <GestureHandlerRootView style={{ flex: 1 }}>
      <HeroUINativeProvider>
        <PersistQueryClientProvider
          client={queryClient}
          persistOptions={persistOptions}
        >
          <AuthProvider>{children}</AuthProvider>
        </PersistQueryClientProvider>
      </HeroUINativeProvider>
    </GestureHandlerRootView>
  );
}
