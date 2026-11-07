import { AppProviders } from "@/providers/app-providers";
import { useAuth } from "@/shared/hooks/use-auth";
import { load, reset } from "@/shared/mocks/saved-store";
import { InstrumentSerif_400Regular_Italic } from "@expo-google-fonts/instrument-serif";
import {
  Inter_400Regular,
  Inter_600SemiBold,
  Inter_700Bold,
  Inter_800ExtraBold,
  useFonts,
} from "@expo-google-fonts/inter";
import { Stack } from "expo-router";
import * as SplashScreen from "expo-splash-screen";
import { useEffect } from "react";
import { Uniwind } from "uniwind";
import "../global.css";

Uniwind.setTheme("light");

SplashScreen.preventAutoHideAsync();

export default function RootLayout() {
  return (
    <AppProviders>
      <RootNavigator />
    </AppProviders>
  );
}

function RootNavigator() {
  const [loaded, fontError] = useFonts({
    Inter_400Regular,
    Inter_800ExtraBold,
    Inter_600SemiBold,
    Inter_700Bold,
    InstrumentSerif_400Regular_Italic,
  });
  const { status, user } = useAuth();
  const ready = (loaded || !!fontError) && status !== "loading";
  useEffect(() => {
    if (fontError) console.error("Error loading fonts", fontError);
  }, [fontError]);

  useEffect(() => {
    if (ready) SplashScreen.hideAsync();
  }, [ready]);

  useEffect(() => {
    if (status === "signedIn" && user) load(user.email);
    if (status === "signedOut") reset();
  }, [status, user]);

  if (!ready) return null;
  return (
    <Stack screenOptions={{ headerShown: false }}>
      <Stack.Protected guard={status === "signedOut"}>
        <Stack.Screen name="(auth)" />
      </Stack.Protected>
      <Stack.Protected guard={status === "signedIn"}>
        <Stack.Screen name="(app)" />
      </Stack.Protected>
    </Stack>
  );
}
