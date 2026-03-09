import AsyncStorage from "@react-native-async-storage/async-storage";

const KEY = "xp_data";

const DEFAULTS = { totalXp: 0, streakCount: 0, lastVoteDate: null, highestSpree: 0 };

export async function getXpData() {
  const raw = await AsyncStorage.getItem(KEY);
  if (!raw) return { ...DEFAULTS };
  return { ...DEFAULTS, ...JSON.parse(raw) };
}

export async function saveXpData(data) {
  await AsyncStorage.setItem(KEY, JSON.stringify(data));
}

export function getStreakMultiplier(streakCount) {
  if (streakCount >= 7) return 2;
  if (streakCount >= 3) return 1.5;
  if (streakCount >= 1) return 1.2;
  return 1;
}
