import { QueryClientProvider } from "@tanstack/react-query";
import { Stack } from "expo-router";
import { StatusBar } from "expo-status-bar";
import { GestureHandlerRootView } from "react-native-gesture-handler";
import { SafeAreaProvider } from "react-native-safe-area-context";

import { Colors, Radius } from "@/constants/theme";
import { queryClient } from "@/lib/query-client";

export default function RootLayout() {
  return (
    <GestureHandlerRootView style={{ flex: 1 }}>
      <QueryClientProvider client={queryClient}>
        <SafeAreaProvider>
          <StatusBar style="light" />
          <Stack
            screenOptions={{
              headerShown: false,
              contentStyle: { backgroundColor: Colors.background },
            }}
          >
            <Stack.Screen name="(tabs)" />
            <Stack.Screen name="preferences" options={{ presentation: "transparentModal" }} />
            <Stack.Screen
              name="interested-in"
              options={{
                presentation: "formSheet",
                sheetAllowedDetents: "fitToContents",
                // Rayon explicite : aide le masque natif à s'aligner et atténue le
                // liseré "Liquid Glass" iOS 26 (bug rns #3235, corrigé en ≥4.17.0,
                // non patchable en Expo Go qui fige rns 4.16.x).
                sheetCornerRadius: Radius.card,
                gestureEnabled: true,
                sheetGrabberVisible: false,
                contentStyle: { backgroundColor: Colors.background },
              }}
            />
          </Stack>
        </SafeAreaProvider>
      </QueryClientProvider>
    </GestureHandlerRootView>
  );
}
