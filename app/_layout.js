import { Stack } from "expo-router";
import { PaperProvider, MD3DarkTheme } from "react-native-paper";
import { XpProvider } from "../context/XpContext";

const theme = {
  ...MD3DarkTheme,
  colors: {
    ...MD3DarkTheme.colors,
    primary: "#BB86FC",
    secondary: "#03DAC6",
    background: "#121212",
    surface: "#1E1E1E",
    surfaceVariant: "#2C2C2C",
  },
};

export default function RootLayout() {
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
