import { useRef, useState, useCallback, useEffect } from "react";
import {
  View,
  FlatList,
  Dimensions,
  StyleSheet,
  ActivityIndicator,
} from "react-native";
import { Text, useTheme } from "react-native-paper";
import { StatusBar } from "expo-status-bar";
import OpinionCard from "../components/OpinionCard";
import { supabase } from "../lib/supabase";

const { height: SCREEN_HEIGHT } = Dimensions.get("window");
const BATCH_SIZE = 5;

export default function FeedScreen() {
  const theme = useTheme();
  const [pairs, setPairs] = useState([]);
  const [loading, setLoading] = useState(true);
  const seenIds = useRef(new Set());

  const fetchPairs = useCallback(async () => {
    const { data, error } = await supabase
      .from("pairs")
      .select(
        `
        id,
        opinion_a:opinion_a_id (id, text, explanation),
        opinion_b:opinion_b_id (id, text, explanation)
      `
      )
      .order("created_at", { ascending: false })
      .limit(BATCH_SIZE * 3);

    if (error) {
      console.error("Error fetching pairs:", error);
      return [];
    }

    const unseen = data.filter((p) => !seenIds.current.has(p.id));
    const shuffled = unseen.sort(() => Math.random() - 0.5);
    const batch = shuffled.slice(0, BATCH_SIZE);

    batch.forEach((p) => seenIds.current.add(p.id));
    return batch;
  }, []);

  const loadInitial = useCallback(async () => {
    setLoading(true);
    const batch = await fetchPairs();
    setPairs(batch);
    setLoading(false);
  }, [fetchPairs]);

  const loadMore = useCallback(async () => {
    const batch = await fetchPairs();
    if (batch.length > 0) {
      setPairs((prev) => [...prev, ...batch]);
    }
  }, [fetchPairs]);

  useEffect(() => {
    loadInitial();
  }, [loadInitial]);

  if (loading) {
    return (
      <View
        style={[
          styles.container,
          styles.center,
          { backgroundColor: theme.colors.background },
        ]}
      >
        <ActivityIndicator size="large" color={theme.colors.primary} />
      </View>
    );
  }

  if (pairs.length === 0) {
    return (
      <View
        style={[
          styles.container,
          styles.center,
          { backgroundColor: theme.colors.background },
        ]}
      >
        <Text variant="bodyLarge" style={{ color: theme.colors.onBackground }}>
          No opinions yet. Be the first!
        </Text>
      </View>
    );
  }

  return (
    <View
      style={[styles.container, { backgroundColor: theme.colors.background }]}
    >
      <StatusBar style="light" />
      <FlatList
        data={pairs}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => <OpinionCard pair={item} />}
        pagingEnabled
        showsVerticalScrollIndicator={false}
        snapToInterval={SCREEN_HEIGHT}
        decelerationRate="fast"
        onEndReached={loadMore}
        onEndReachedThreshold={2}
        getItemLayout={(_, index) => ({
          length: SCREEN_HEIGHT,
          offset: SCREEN_HEIGHT * index,
          index,
        })}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  center: {
    justifyContent: "center",
    alignItems: "center",
  },
});
