import { useState } from "react";
import { View, Dimensions, StyleSheet, Pressable } from "react-native";
import { Text, useTheme } from "react-native-paper";
import { rollChestReward } from "../lib/xpEngine";
import { useXp } from "../context/XpContext";
import ChestModal from "./ChestModal";

const { height: SCREEN_HEIGHT } = Dimensions.get("window");

export default function ChestCard() {
  const theme = useTheme();
  const { activatePowerup, addXp } = useXp();
  const [opened, setOpened] = useState(false);
  const [reward, setReward] = useState(null);
  const [modalVisible, setModalVisible] = useState(false);

  const handleTap = () => {
    if (opened) return;
    const r = rollChestReward();
    setReward(r);
    setModalVisible(true);
  };

  const handleDismiss = () => {
    setModalVisible(false);
    setOpened(true);
    if (reward) {
      if (reward.type === "xp") {
        addXp(reward.amount);
      } else if (reward.type === "powerup") {
        activatePowerup(reward.powerup);
      }
    }
  };

  return (
    <View style={[styles.container, { backgroundColor: theme.colors.background }]}>
      {opened ? (
        <View style={styles.openedContainer}>
          <Text style={styles.openedEmoji}>✨</Text>
          <Text variant="titleMedium" style={{ color: theme.colors.onSurfaceVariant }}>
            Opened!
          </Text>
        </View>
      ) : (
        <Pressable onPress={handleTap} style={styles.chestContainer}>
          <View style={[styles.chestBox, { borderColor: "#FFD700" }]}>
            <Text style={styles.chestEmoji}>🎁</Text>
            <Text variant="headlineSmall" style={[styles.chestTitle, { color: "#FFD700" }]}>
              Mystery Chest
            </Text>
            <Text variant="bodyMedium" style={{ color: theme.colors.onSurfaceVariant }}>
              Tap to Open!
            </Text>
          </View>
        </Pressable>
      )}
      <ChestModal
        visible={modalVisible}
        onDismiss={handleDismiss}
        reward={reward}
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
  },
  chestContainer: {
    alignItems: "center",
  },
  chestBox: {
    borderWidth: 2,
    borderRadius: 20,
    padding: 32,
    alignItems: "center",
    gap: 12,
  },
  chestEmoji: {
    fontSize: 64,
  },
  chestTitle: {
    fontWeight: "bold",
    letterSpacing: 2,
  },
  openedContainer: {
    alignItems: "center",
    gap: 8,
  },
  openedEmoji: {
    fontSize: 48,
  },
});
