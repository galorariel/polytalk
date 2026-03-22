import { View, StyleSheet } from "react-native";
import { Text, IconButton, useTheme } from "react-native-paper";
import { useRouter } from "expo-router";
import { useXp } from "../context/XpContext";
import palette from "../theme/palette";

export default function XpTopBar() {
  const theme = useTheme();
  const router = useRouter();
  const { totalXp, streakCount } = useXp();

  return (
    <View style={styles.container}>
      {streakCount > 0 && (
        <View style={styles.streakBadge}>
          <Text style={styles.flameIcon}>🔥</Text>
          <Text style={[styles.streakText, { color: palette.streakFlame }]}>
            {streakCount}
          </Text>
        </View>
      )}
      <View style={styles.spacer} />
      <Text style={[styles.xpText, { color: palette.xpGold }]}>
        {totalXp} XP
      </Text>
      <IconButton
        icon="chart-arc"
        iconColor={theme.colors.onBackground}
        size={28}
        onPress={() => router.push("/stats")}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: "row",
    alignItems: "center",
    paddingHorizontal: 4,
  },
  streakBadge: {
    flexDirection: "row",
    alignItems: "center",
    gap: 2,
    paddingLeft: 8,
  },
  flameIcon: {
    fontSize: 18,
  },
  streakText: {
    fontWeight: "bold",
    fontSize: 16,
  },
  spacer: {
    flex: 1,
  },
  xpText: {
    fontWeight: "bold",
    fontSize: 16,
  },
});
