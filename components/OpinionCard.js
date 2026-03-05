import { useState } from "react";
import { View, Dimensions, StyleSheet, Pressable } from "react-native";
import { Text, useTheme } from "react-native-paper";
import { supabase } from "../lib/supabase";

const { height: SCREEN_HEIGHT } = Dimensions.get("window");

export default function OpinionCard({ pair }) {
  const theme = useTheme();
  const [picked, setPicked] = useState(null);
  const [counts, setCounts] = useState({ a: 0, b: 0 });

  const handlePick = async (opinionId) => {
    if (picked) return;
    setPicked(opinionId);

    // Record vote
    await supabase.from("votes").insert({
      pair_id: pair.id,
      picked_opinion_id: opinionId,
    });

    // Fetch updated counts
    const { data } = await supabase
      .from("votes")
      .select("picked_opinion_id")
      .eq("pair_id", pair.id);

    if (data) {
      const aCount = data.filter(
        (v) => v.picked_opinion_id === pair.opinion_a.id
      ).length;
      const bCount = data.filter(
        (v) => v.picked_opinion_id === pair.opinion_b.id
      ).length;
      setCounts({ a: aCount, b: bCount });
    }
  };

  const total = counts.a + counts.b;
  const pctA = total > 0 ? Math.round((counts.a / total) * 100) : 0;
  const pctB = total > 0 ? Math.round((counts.b / total) * 100) : 0;

  return (
    <View
      style={[
        styles.container,
        { backgroundColor: theme.colors.background },
      ]}
    >
      <Text
        variant="labelMedium"
        style={[styles.vsLabel, { color: theme.colors.onSurfaceVariant }]}
      >
        Pick a side
      </Text>

      <Pressable
        onPress={() => handlePick(pair.opinion_a.id)}
        style={[
          styles.opinionBox,
          {
            backgroundColor: theme.colors.surface,
            borderColor:
              picked === pair.opinion_a.id
                ? theme.colors.primary
                : theme.colors.surfaceVariant,
            borderWidth: picked === pair.opinion_a.id ? 2 : 1,
          },
        ]}
      >
        <Text
          variant="titleMedium"
          style={[styles.opinionText, { color: theme.colors.onSurface }]}
        >
          {pair.opinion_a.text}
        </Text>
        {picked && (
          <Text
            variant="headlineMedium"
            style={[styles.percentage, { color: theme.colors.primary }]}
          >
            {pctA}%
          </Text>
        )}
      </Pressable>

      <Text
        variant="titleLarge"
        style={[styles.vs, { color: theme.colors.onSurfaceVariant }]}
      >
        VS
      </Text>

      <Pressable
        onPress={() => handlePick(pair.opinion_b.id)}
        style={[
          styles.opinionBox,
          {
            backgroundColor: theme.colors.surface,
            borderColor:
              picked === pair.opinion_b.id
                ? theme.colors.secondary
                : theme.colors.surfaceVariant,
            borderWidth: picked === pair.opinion_b.id ? 2 : 1,
          },
        ]}
      >
        <Text
          variant="titleMedium"
          style={[styles.opinionText, { color: theme.colors.onSurface }]}
        >
          {pair.opinion_b.text}
        </Text>
        {picked && (
          <Text
            variant="headlineMedium"
            style={[styles.percentage, { color: theme.colors.secondary }]}
          >
            {pctB}%
          </Text>
        )}
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    height: SCREEN_HEIGHT,
    justifyContent: "center",
    alignItems: "center",
    paddingHorizontal: 24,
    gap: 16,
  },
  vsLabel: {
    textTransform: "uppercase",
    letterSpacing: 2,
    marginBottom: 8,
  },
  opinionBox: {
    width: "100%",
    borderRadius: 16,
    padding: 24,
    minHeight: 140,
    justifyContent: "center",
    alignItems: "center",
  },
  opinionText: {
    textAlign: "center",
    lineHeight: 26,
  },
  percentage: {
    marginTop: 12,
    fontWeight: "bold",
  },
  vs: {
    fontWeight: "bold",
    letterSpacing: 4,
  },
});
