import { useEffect, useRef } from "react";
import { View, StyleSheet } from "react-native";
import { Modal, Portal, Text, Button, useTheme } from "react-native-paper";

export default function ExplainModal({ visible, onDismiss, opinion, onRead }) {
  const theme = useTheme();
  const awarded = useRef(false);

  useEffect(() => {
    if (visible && !awarded.current) {
      awarded.current = true;
      onRead?.();
    }
    if (!visible) {
      awarded.current = false;
    }
  }, [visible, onRead]);

  return (
    <Portal>
      <Modal
        visible={visible}
        onDismiss={onDismiss}
        contentContainerStyle={[
          styles.modal,
          { backgroundColor: theme.colors.surface },
        ]}
      >
        <Text
          variant="titleMedium"
          style={{ color: theme.colors.onSurface, marginBottom: 8 }}
        >
          Explanation
        </Text>

        {opinion && (
          <View
            style={[
              styles.quotedOpinion,
              { backgroundColor: theme.colors.surfaceVariant },
            ]}
          >
            <Text
              variant="bodyMedium"
              style={{ color: theme.colors.onSurfaceVariant }}
            >
              "{opinion.text}"
            </Text>
          </View>
        )}

        <Text
          variant="bodyLarge"
          style={{
            color: opinion?.explanation
              ? theme.colors.onSurface
              : theme.colors.onSurfaceVariant,
            fontStyle: opinion?.explanation ? "normal" : "italic",
            marginBottom: 16,
          }}
        >
          {opinion?.explanation || "No explanation"}
        </Text>

        <View style={styles.buttons}>
          <Button mode="outlined" onPress={onDismiss}>
            Close
          </Button>
        </View>
      </Modal>
    </Portal>
  );
}

const styles = StyleSheet.create({
  modal: {
    margin: 24,
    padding: 24,
    borderRadius: 16,
  },
  quotedOpinion: {
    padding: 12,
    borderRadius: 8,
    marginBottom: 16,
  },
  buttons: {
    flexDirection: "row",
    justifyContent: "flex-end",
  },
});
