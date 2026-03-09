import { View, StyleSheet, Pressable } from "react-native";
import { Modal, Portal, Text, useTheme } from "react-native-paper";

const POWERUP_LABELS = { double: "Double Points — 20 min!", frenzy: "Frenzy Mode — 15 min!", lucky: "Lucky Charm — 10 min!" };

export default function ChestModal({ visible, onDismiss, reward }) {
  const theme = useTheme();

  if (!reward) return null;

  const label =
    reward.type === "xp"
      ? `+${reward.amount} XP`
      : POWERUP_LABELS[reward.powerup] || reward.powerup;

  const color = reward.type === "xp" ? "#FFD700" : "#BB86FC";

  return (
    <Portal>
      <Modal
        visible={visible}
        onDismiss={onDismiss}
        contentContainerStyle={[styles.modal, { backgroundColor: theme.colors.surface }]}
      >
        <Pressable onPress={onDismiss} style={styles.inner}>
          <Text style={styles.emoji}>🎁</Text>
          <Text variant="headlineSmall" style={[styles.title, { color: theme.colors.onSurface }]}>
            Chest Opened!
          </Text>
          <Text variant="headlineMedium" style={[styles.reward, { color }]}>
            {label}
          </Text>
          <Text variant="bodySmall" style={{ color: theme.colors.onSurfaceVariant, marginTop: 16 }}>
            Tap anywhere to continue
          </Text>
        </Pressable>
      </Modal>
    </Portal>
  );
}

const styles = StyleSheet.create({
  modal: {
    margin: 32,
    padding: 32,
    borderRadius: 20,
    borderWidth: 2,
    borderColor: "#FFD700",
    alignItems: "center",
  },
  inner: {
    alignItems: "center",
  },
  emoji: {
    fontSize: 48,
    marginBottom: 12,
  },
  title: {
    fontWeight: "bold",
    marginBottom: 8,
  },
  reward: {
    fontWeight: "bold",
  },
});
