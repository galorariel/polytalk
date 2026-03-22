import { Stack } from "expo-router";
import { ActivityIndicator, View } from "react-native";
import { PaperProvider, MD3DarkTheme } from "react-native-paper";
import { useFonts } from "expo-font";
import palette from "../theme/palette";
import { XpProvider } from "../context/XpContext";

const FONT_FAMILY = "WDXLLubrifontSC";

const fontConfig = {
  fontFamily: FONT_FAMILY,
};

const theme = {
  ...MD3DarkTheme,
  colors: {
    ...MD3DarkTheme.colors,
    primary: palette.primary,
    secondary: palette.secondary,
    background: palette.background,
    surface: palette.surface,
    surfaceVariant: palette.surfaceVariant,
    onSurface: palette.white,
    onBackground: palette.white,
    onSurfaceVariant: palette.textMuted,
  },
  fonts: {
    ...MD3DarkTheme.fonts,
    displayLarge: { ...MD3DarkTheme.fonts.displayLarge, ...fontConfig },
    displayMedium: { ...MD3DarkTheme.fonts.displayMedium, ...fontConfig },
    displaySmall: { ...MD3DarkTheme.fonts.displaySmall, ...fontConfig },
    headlineLarge: { ...MD3DarkTheme.fonts.headlineLarge, ...fontConfig },
    headlineMedium: { ...MD3DarkTheme.fonts.headlineMedium, ...fontConfig },
    headlineSmall: { ...MD3DarkTheme.fonts.headlineSmall, ...fontConfig },
    titleLarge: { ...MD3DarkTheme.fonts.titleLarge, ...fontConfig },
    titleMedium: { ...MD3DarkTheme.fonts.titleMedium, ...fontConfig },
    titleSmall: { ...MD3DarkTheme.fonts.titleSmall, ...fontConfig },
    bodyLarge: { ...MD3DarkTheme.fonts.bodyLarge, ...fontConfig },
    bodyMedium: { ...MD3DarkTheme.fonts.bodyMedium, ...fontConfig },
    bodySmall: { ...MD3DarkTheme.fonts.bodySmall, ...fontConfig },
    labelLarge: { ...MD3DarkTheme.fonts.labelLarge, ...fontConfig },
    labelMedium: { ...MD3DarkTheme.fonts.labelMedium, ...fontConfig },
    labelSmall: { ...MD3DarkTheme.fonts.labelSmall, ...fontConfig },
  },
};

export default function RootLayout() {
  const [fontsLoaded] = useFonts({
    [FONT_FAMILY]: require("../assets/fonts/WDXLLubrifontSC-Regular.ttf"),
  });

  if (!fontsLoaded) {
    return (
      <View style={{ flex: 1, justifyContent: "center", alignItems: "center", backgroundColor: palette.background }}>
        <ActivityIndicator size="large" color={palette.primary} />
      </View>
    );
  }

  return (
    <PaperProvider theme={theme}>
      <XpProvider>
        <Stack
          screenOptions={{
            headerShown: false,
          }}
        />
      </XpProvider>
    </PaperProvider>
  );
}
