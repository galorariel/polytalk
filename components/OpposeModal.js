import { useState } from "react";
import { View, StyleSheet, ScrollView } from "react-native";
import {
  Modal,
  Portal,
  Text,
  TextInput,
  Button,
  useTheme,
} from "react-native-paper";
import { supabase } from "../lib/supabase";

export default function OpposeModal({ visible, onDismiss, opposingOpinion }) {
  const theme = useTheme();
  const [text, setText] = useState("");
  const [explanation, setExplanation] = useState("");
  const [submitting, setSubmitting] = useState(false);

  const handleSubmit = async () => {
    const trimmed = text.trim();
    if (!trimmed || !opposingOpinion) return;

    setSubmitting(true);

    // Create the new opinion
    const { data: newOpinion, error: opinionError } = await supabase
      .from("opinions")
      .insert({
        text: trimmed,
        explanation: explanation.trim() || null,
      })
      .select("id")
      .single();

    if (opinionError) {
      console.error("Error creating opinion:", opinionError);
      setSubmitting(false);
      return;
    }

    // Create a new pair linking the existing opinion with the new one
    const { error: pairError } = await supabase.from("pairs").insert({
      opinion_a_id: opposingOpinion.id,
      opinion_b_id: newOpinion.id,
    });

    if (pairError) {
      console.error("Error creating pair:", pairError);
    }

    setSubmitting(false);
    setText("");
    setExplanation("");
    onDismiss();
  };

  return (
    <Portal>
      <Modal
        visible={visible}
        onDismiss={onDismiss}
        style={{ backgroundColor: "rgba(0,0,0,0.7)" }}
        contentContainerStyle={[
          styles.modal,
          { backgroundColor: theme.colors.surface },
        ]}
      >
        <ScrollView keyboardShouldPersistTaps="handled" bounces={false}>
          <Text
            variant="titleMedium"
            style={{ color: theme.colors.onSurface, marginBottom: 8 }}
          >
            Write your opposing opinion
          </Text>

          {opposingOpinion && (
            <View
              style={[
                styles.quotedOpinion,
                { backgroundColor: theme.colors.surfaceVariant },
              ]}
            >
              <Text
                variant="labelSmall"
                style={{ color: theme.colors.onSurfaceVariant }}
              >
                Opposing:
              </Text>
              <Text
                variant="bodyMedium"
                style={{ color: theme.colors.onSurfaceVariant }}
              >
                "{opposingOpinion.text}"
              </Text>
            </View>
          )}

          <TextInput
            mode="outlined"
            placeholder="Type your opinion..."
            value={text}
            onChangeText={setText}
            multiline
            numberOfLines={3}
            style={styles.input}
            maxLength={200}
          />

          <Text
            variant="labelSmall"
            style={{
              color: theme.colors.onSurfaceVariant,
              textAlign: "right",
              marginBottom: 12,
            }}
          >
            {text.length}/200
          </Text>

          <TextInput
            mode="outlined"
            placeholder="Add an explanation (optional)..."
            value={explanation}
            onChangeText={setExplanation}
            multiline
            numberOfLines={2}
            style={styles.input}
            maxLength={300}
          />

          <Text
            variant="labelSmall"
            style={{
              color: theme.colors.onSurfaceVariant,
              textAlign: "right",
              marginBottom: 12,
            }}
          >
            {explanation.length}/300
          </Text>

          <View style={styles.buttons}>
            <Button mode="outlined" onPress={onDismiss} disabled={submitting}>
              Cancel
            </Button>
            <Button
              mode="contained"
              onPress={handleSubmit}
              disabled={!text.trim() || submitting}
              loading={submitting}
            >
              Submit
            </Button>
          </View>
        </ScrollView>
      </Modal>
    </Portal>
  );
}

const styles = StyleSheet.create({
  modal: {
    marginHorizontal: 24,
    marginTop: 60,
    marginBottom: "auto",
    padding: 24,
    borderRadius: 16,
  },
  quotedOpinion: {
    padding: 12,
    borderRadius: 8,
    marginBottom: 16,
    gap: 4,
  },
  input: {
    marginBottom: 4,
  },
  buttons: {
    flexDirection: "row",
    justifyContent: "flex-end",
    gap: 12,
  },
});
