import { useState, useEffect } from "react";
import { View, StyleSheet } from "react-native";
import { Text } from "react-native-paper";
import { useXp } from "../context/XpContext";
import palette from "../theme/palette";

const COLORS = {
  double: palette.powerupDouble,
  frenzy: palette.powerupFrenzy,
  lucky: palette.powerupLucky,
};
const LABELS = { double: "Double Points", frenzy: "Frenzy Mode", lucky: "Lucky Charm" };

function formatTime(ms) {
  if (ms <= 0) return "0:00";
  const totalSec = Math.ceil(ms / 1000);
  const min = Math.floor(totalSec / 60);
  const sec = totalSec % 60;
  return `${min}:${sec.toString().padStart(2, "0")}`;
}

export default function PowerupBanner() {
  const { activePowerups } = useXp();
  const [, setTick] = useState(0);

  useEffect(() => {
    if (activePowerups.length === 0) return;
    const interval = setInterval(() => setTick((t) => t + 1), 1000);
    return () => clearInterval(interval);
  }, [activePowerups.length]);

  if (activePowerups.length === 0) return null;

  return (
    <View style={styles.container}>
      {activePowerups.map((p) => {
        const remaining = p.expiresAt - Date.now();
        if (remaining <= 0) return null;
        const color = COLORS[p.type] || palette.white;
        return (
          <View key={p.type} style={[styles.banner, { backgroundColor: color + "22", borderColor: color }]}>
            <Text style={[styles.label, { color }]}>
              {LABELS[p.type] || p.type} — {formatTime(remaining)}
            </Text>
          </View>
        );
      })}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    paddingHorizontal: 12,
    gap: 4,
  },
  banner: {
    borderRadius: 8,
    borderWidth: 1,
    paddingVertical: 4,
    paddingHorizontal: 12,
    alignItems: "center",
  },
  label: {
    fontSize: 12,
    fontWeight: "bold",
    letterSpacing: 1,
  },
});
