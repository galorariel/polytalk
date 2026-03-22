import { useState, useCallback } from "react";
import { View, StyleSheet } from "react-native";
import { Text, IconButton, useTheme } from "react-native-paper";
import { useRouter } from "expo-router";
import { useFocusEffect } from "@react-navigation/native";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import BiasGauge from "../components/BiasGauge";
import { getBiasStats } from "../lib/biasStorage";
import palette from "../theme/palette";

function getLabel(score) {
  if (score <= 30) return "Independent Thinker";
  if (score <= 60) return "Balanced";
  return "Crowd Follower";
}

export default function StatsScreen() {
  const theme = useTheme();
  const router = useRouter();
  const insets = useSafeAreaInsets();
  const [stats, setStats] = useState({ totalPicks: 0, majorityPicks: 0 });

  useFocusEffect(
    useCallback(() => {
      getBiasStats().then(setStats);
    }, [])
  );

  const score =
    stats.totalPicks > 0
      ? Math.round((stats.majorityPicks / stats.totalPicks) * 100)
      : 0;

  return (
    <View
      style={[
        styles.container,
        { backgroundColor: theme.colors.background, paddingTop: insets.top },
      ]}
    >
      <View style={styles.header}>
        <IconButton
          icon="arrow-left"
          iconColor={theme.colors.onBackground}
          onPress={() => router.back()}
        />
        <Text variant="titleLarge" style={{ color: theme.colors.onBackground }}>
          Your Bias Rating
        </Text>
        <View style={{ width: 48 }} />
      </View>

      {stats.totalPicks === 0 ? (
        <View style={styles.emptyContainer}>
          <Text
            variant="bodyLarge"
            style={{ color: theme.colors.onSurfaceVariant, textAlign: "center" }}
          >
            Vote on some opinions to see your bias rating!
          </Text>
        </View>
      ) : (
        <View style={styles.content}>
          <BiasGauge score={score} />

          <Text
            variant="displaySmall"
            style={[styles.score, { color: palette.biasScore }]}
          >
            {score}%
          </Text>
          <Text
            variant="titleMedium"
            style={{ color: theme.colors.onBackground }}
          >
            {getLabel(score)}
          </Text>

          <View style={styles.detail}>
            <Text
              variant="bodyMedium"
              style={{ color: theme.colors.onSurfaceVariant, textAlign: "center" }}
            >
              Based on {stats.totalPicks} vote{stats.totalPicks !== 1 ? "s" : ""}
            </Text>
            <Text
              variant="bodyMedium"
              style={{ color: theme.colors.onSurfaceVariant, textAlign: "center" }}
            >
              You agreed with the majority {stats.majorityPicks} out of{" "}
              {stats.totalPicks} times
            </Text>
          </View>
        </View>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  header: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    paddingRight: 8,
  },
  emptyContainer: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    paddingHorizontal: 32,
  },
  content: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
    paddingHorizontal: 32,
    gap: 8,
  },
  score: {
    fontWeight: "bold",
    marginTop: 8,
  },
  detail: {
    marginTop: 24,
    gap: 4,
    alignItems: "center",
  },
});
