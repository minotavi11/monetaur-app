import { AuthProvider } from "@/features/auth/auth-provider";
import { persistOptions, queryClient } from "@/shared/services/query-client";
import { PersistQueryClientProvider } from "@tanstack/react-query-persist-client";
import { usePathname } from "expo-router";
import { HeroUINativeProvider } from "heroui-native";
import { type ReactNode } from "react";
import { GestureHandlerRootView } from "react-native-gesture-handler";
import { useSafeAreaInsets } from "react-native-safe-area-context";

export function AppProviders({ children }: { children: ReactNode }) {
  const pathname = usePathname();
  const { bottom } = useSafeAreaInsets();
  const toastBottom = pathname.startsWith("/artwork")
    ? bottom + 40
    : bottom + 56 + 16;

  return (
    <GestureHandlerRootView style={{ flex: 1 }}>
      <HeroUINativeProvider
        config={{
          toast: { insets: { bottom: toastBottom } },
        }}
      >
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
