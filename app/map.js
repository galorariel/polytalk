import { useState, useEffect } from "react";
import { View, StyleSheet, ActivityIndicator, Platform } from "react-native";
import {
  Text,
  IconButton,
  ToggleButton,
  useTheme,
} from "react-native-paper";
import { useRouter, useLocalSearchParams } from "expo-router";
import { useSafeAreaInsets } from "react-native-safe-area-context";

let MapView, Marker, Heatmap, PROVIDER_GOOGLE;
if (Platform.OS !== "web") {
  const Maps = require("react-native-maps");
  MapView = Maps.default;
  Marker = Maps.Marker;
  Heatmap = Maps.Heatmap;
  PROVIDER_GOOGLE = Maps.PROVIDER_GOOGLE;
}
import { supabase } from "../lib/supabase";

const OPINION_A_COLOR = "#BB86FC";
const OPINION_B_COLOR = "#03DAC6";

export default function MapScreen() {
  const theme = useTheme();
  const router = useRouter();
  const insets = useSafeAreaInsets();
  const { pairId, opinionAId } = useLocalSearchParams();

  const [votes, setVotes] = useState([]);
  const [loading, setLoading] = useState(true);
  const [mode, setMode] = useState("pins");

  useEffect(() => {
    (async () => {
      const { data } = await supabase
        .from("votes")
        .select("picked_opinion_id, lat, lng")
        .eq("pair_id", pairId)
        .not("lat", "is", null)
        .not("lng", "is", null);

      setVotes(data || []);
      setLoading(false);
    })();
  }, [pairId]);

  const initialRegion =
    votes.length > 0
      ? {
          latitude:
            votes.reduce((s, v) => s + v.lat, 0) / votes.length,
          longitude:
            votes.reduce((s, v) => s + v.lng, 0) / votes.length,
          latitudeDelta: 30,
          longitudeDelta: 30,
        }
      : {
          latitude: 20,
          longitude: 0,
          latitudeDelta: 100,
          longitudeDelta: 100,
        };

  const heatmapPoints = votes.map((v) => ({
    latitude: v.lat,
    longitude: v.lng,
    weight: 1,
  }));

  return (
    <View
      style={[
        styles.container,
        { backgroundColor: theme.colors.background },
      ]}
    >
      {Platform.OS === "web" ? (
        <View style={styles.center}>
          <Text
            variant="bodyLarge"
            style={{ color: theme.colors.onSurfaceVariant }}
          >
            Map view is only available on mobile.
          </Text>
        </View>
      ) : loading ? (
        <View style={styles.center}>
          <ActivityIndicator size="large" color={theme.colors.primary} />
        </View>
      ) : votes.length === 0 ? (
        <View style={styles.center}>
          <Text
            variant="bodyLarge"
            style={{ color: theme.colors.onSurfaceVariant }}
          >
            No location data for this pair yet.
          </Text>
        </View>
      ) : (
        <MapView
          provider={PROVIDER_GOOGLE}
          style={StyleSheet.absoluteFill}
          initialRegion={initialRegion}
          clusterColor={theme.colors.primary}
        >
          {mode === "pins" &&
            votes.map((v, i) => {
              const isA = v.picked_opinion_id === opinionAId;
              return (
                <Marker
                  key={i}
                  coordinate={{ latitude: v.lat, longitude: v.lng }}
                  pinColor={isA ? OPINION_A_COLOR : OPINION_B_COLOR}
                />
              );
            })}
          {mode === "heatmap" && heatmapPoints.length > 0 && (
            <Heatmap
              points={heatmapPoints}
              radius={30}
              opacity={0.7}
              gradient={{
                colors: ["#03DAC6", "#7CB8E4", "#BB86FC", "#9B6FD9", "#6200EE"],
                startPoints: [0.05, 0.2, 0.4, 0.7, 1.0],
                colorMapSize: 256,
              }}
            />
          )}
        </MapView>
      )}

      <View
        pointerEvents="box-none"
        style={[styles.overlay, { top: insets.top }]}
      >
        <IconButton
          icon="arrow-left"
          iconColor={theme.colors.onBackground}
          style={styles.backButton}
          onPress={() => router.back()}
        />
        <Text variant="titleMedium" style={styles.title}>
          Vote Map
        </Text>
        <View style={{ width: 48 }} />
      </View>

      {!loading && votes.length > 0 && (
        <View
          style={[styles.toggleContainer, { bottom: insets.bottom + 16 }]}
        >
          <ToggleButton.Row
            onValueChange={(val) => val && setMode(val)}
            value={mode}
          >
            <ToggleButton
              icon="map-marker"
              value="pins"
              style={[
                styles.toggleBtn,
                {
                  backgroundColor:
                    mode === "pins"
                      ? theme.colors.primary
                      : theme.colors.surface,
                },
              ]}
              iconColor={
                mode === "pins"
                  ? theme.colors.background
                  : theme.colors.onSurface
              }
            />
            <ToggleButton
              icon="fire"
              value="heatmap"
              style={[
                styles.toggleBtn,
                {
                  backgroundColor:
                    mode === "heatmap"
                      ? theme.colors.primary
                      : theme.colors.surface,
                },
              ]}
              iconColor={
                mode === "heatmap"
                  ? theme.colors.background
                  : theme.colors.onSurface
              }
            />
          </ToggleButton.Row>

          {mode === "pins" && (
            <View style={styles.legend}>
              <View style={styles.legendItem}>
                <View
                  style={[
                    styles.legendDot,
                    { backgroundColor: OPINION_A_COLOR },
                  ]}
                />
                <Text
                  variant="labelSmall"
                  style={{ color: "#fff" }}
                >
                  Opinion A
                </Text>
              </View>
              <View style={styles.legendItem}>
                <View
                  style={[
                    styles.legendDot,
                    { backgroundColor: OPINION_B_COLOR },
                  ]}
                />
                <Text
                  variant="labelSmall"
                  style={{ color: "#fff" }}
                >
                  Opinion B
                </Text>
              </View>
            </View>
          )}
        </View>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  center: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
  },
  overlay: {
    position: "absolute",
    left: 0,
    right: 0,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    paddingRight: 8,
  },
  backButton: {
    backgroundColor: "rgba(0,0,0,0.4)",
    borderRadius: 20,
  },
  title: {
    color: "#fff",
    fontWeight: "bold",
    textShadowColor: "rgba(0,0,0,0.6)",
    textShadowOffset: { width: 0, height: 1 },
    textShadowRadius: 4,
  },
  toggleContainer: {
    position: "absolute",
    alignSelf: "center",
    alignItems: "center",
    gap: 8,
  },
  toggleBtn: {
    borderRadius: 12,
  },
  legend: {
    flexDirection: "row",
    gap: 16,
    backgroundColor: "rgba(0,0,0,0.5)",
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 8,
  },
  legendItem: {
    flexDirection: "row",
    alignItems: "center",
    gap: 4,
  },
  legendDot: {
    width: 10,
    height: 10,
    borderRadius: 5,
  },
});
