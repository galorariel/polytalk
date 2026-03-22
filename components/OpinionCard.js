import { useState } from "react";
import { View, Dimensions, StyleSheet, Pressable } from "react-native";
import { Text, Button, useTheme } from "react-native-paper";
import { useRouter } from "expo-router";
import { supabase } from "../lib/supabase";
import { recordPick } from "../lib/biasStorage";
import { getLocation } from "../lib/location";
import { useXp } from "../context/XpContext";
import OpposeModal from "./OpposeModal";
import ExplainModal from "./ExplainModal";

const { height: SCREEN_HEIGHT } = Dimensions.get("window");

export default function OpinionCard({ pair }) {
  const theme = useTheme();
  const router = useRouter();
  const { awardVoteXp, awardBonusXp } = useXp();
  const [picked, setPicked] = useState(null);
  const [opposeTarget, setOpposeTarget] = useState(null);
  const [explainTarget, setExplainTarget] = useState(null);

  const counts = pair.prefetchedCounts || { a: 0, b: 0 };
  const total = counts.a + counts.b;
  const pctA = total > 0 ? Math.round((counts.a / total) * 100) : 0;
  const pctB = total > 0 ? Math.round((counts.b / total) * 100) : 0;

  const handlePick = (opinionId) => {
    if (picked) return;
    setPicked(opinionId);
    awardVoteXp();

    // Determine majority from pre-fetched counts (before user's vote)
    const userPickedA = opinionId === pair.opinion_a.id;
    const userCount = userPickedA ? counts.a : counts.b;
    const otherCount = userPickedA ? counts.b : counts.a;
    recordPick(userCount >= otherCount);

    // Fire vote + location in background
    (async () => {
      const loc = await getLocation();
      await supabase.from("votes").insert({
        pair_id: pair.id,
        picked_opinion_id: opinionId,
        ...(loc && { lat: loc.lat, lng: loc.lng }),
      });
    })();
  };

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

      <View style={styles.opinionWrapper}>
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
        <View style={styles.buttonRow}>
          <Button
            mode="text"
            compact
            onPress={() => {
              setOpposeTarget(pair.opinion_a);
              awardBonusXp("oppose");
            }}
            labelStyle={styles.actionLabel}
            textColor={theme.colors.onSurfaceVariant}
          >
            Oppose
          </Button>
          <Button
            mode="text"
            compact
            onPress={() => {
              setExplainTarget(pair.opinion_a);
              awardBonusXp("explanation");
            }}
            labelStyle={styles.actionLabel}
            textColor={theme.colors.onSurfaceVariant}
          >
            Explain
          </Button>
        </View>
      </View>

      <Text
        variant="titleLarge"
        style={[styles.vs, { color: theme.colors.onSurfaceVariant }]}
      >
        VS
      </Text>

      <View style={styles.opinionWrapper}>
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
        <View style={styles.buttonRow}>
          <Button
            mode="text"
            compact
            onPress={() => {
              setOpposeTarget(pair.opinion_b);
              awardBonusXp("oppose");
            }}
            labelStyle={styles.actionLabel}
            textColor={theme.colors.onSurfaceVariant}
          >
            Oppose
          </Button>
          <Button
            mode="text"
            compact
            onPress={() => {
              setExplainTarget(pair.opinion_b);
              awardBonusXp("explanation");
            }}
            labelStyle={styles.actionLabel}
            textColor={theme.colors.onSurfaceVariant}
          >
            Explain
          </Button>
        </View>
      </View>

      {picked && (
        <Button
          mode="text"
          compact
          icon="map-marker"
          onPress={() => {
            awardBonusXp("map");
            router.push({
              pathname: "/map",
              params: { pairId: pair.id, opinionAId: pair.opinion_a.id },
            });
          }}
          labelStyle={styles.vsLabel}
          textColor={theme.colors.onSurfaceVariant}
        >
          Map
        </Button>
      )}

      <OpposeModal
        visible={!!opposeTarget}
        onDismiss={() => setOpposeTarget(null)}
        opposingOpinion={opposeTarget}
      />
      <ExplainModal
        visible={!!explainTarget}
        onDismiss={() => setExplainTarget(null)}
        opinion={explainTarget}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    height: SCREEN_HEIGHT,
    justifyContent: "center",
    alignItems: "center",
    paddingHorizontal: 24,
    gap: 12,
  },
  vsLabel: {
    textTransform: "uppercase",
    letterSpacing: 2,
    marginBottom: 4,
  },
  opinionWrapper: {
    width: "100%",
    alignItems: "center",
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
  buttonRow: {
    flexDirection: "row",
    gap: 8,
  },
  actionLabel: {
    fontSize: 12,
    textTransform: "uppercase",
    letterSpacing: 1,
  },
  vs: {
    fontWeight: "bold",
    letterSpacing: 4,
  },
});
