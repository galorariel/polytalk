import AsyncStorage from "@react-native-async-storage/async-storage";

const KEY = "bias_stats";

export async function getBiasStats() {
  const raw = await AsyncStorage.getItem(KEY);
  if (!raw) return { totalPicks: 0, majorityPicks: 0 };
  return JSON.parse(raw);
}

export async function recordPick(isWithMajority) {
  const stats = await getBiasStats();
  stats.totalPicks += 1;
  if (isWithMajority) stats.majorityPicks += 1;
  await AsyncStorage.setItem(KEY, JSON.stringify(stats));
}
