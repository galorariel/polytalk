export const BASE_VOTE_XP = 10;

export const SPREE_MILESTONES = { 3: 5, 5: 15, 10: 30 };
export const FRENZY_MILESTONES = { 2: 5, 3: 15, 5: 30 };

export const BONUS_XP = { explanation: 10, map: 25, oppose: 50 };

export const CHEST_BASE_RATE = 1 / 17;
export const CHEST_LUCKY_RATE = 2 / 17;

// ── Testing knob: set to 1 to get a chest after every card, null for normal rates ──
export const DEV_CHEST_RATE = null;

export function calculateVoteXp({ streakMultiplier = 1, doublePoints = false, spreeCount = 0, frenzy = false }) {
  const base = BASE_VOTE_XP * streakMultiplier * (doublePoints ? 2 : 1);
  const milestones = frenzy ? FRENZY_MILESTONES : SPREE_MILESTONES;
  const spreeBonus = milestones[spreeCount] || 0;
  return { base: Math.round(base), spreeBonus, total: Math.round(base) + spreeBonus };
}

const CHEST_REWARDS = [
  { type: "xp", amount: 50, weight: 30 },
  { type: "xp", amount: 100, weight: 20 },
  { type: "xp", amount: 150, weight: 10 },
  { type: "powerup", powerup: "double", weight: 15 },
  { type: "powerup", powerup: "frenzy", weight: 15 },
  { type: "powerup", powerup: "lucky", weight: 10 },
];

export function rollChestReward() {
  const totalWeight = CHEST_REWARDS.reduce((s, r) => s + r.weight, 0);
  let roll = Math.random() * totalWeight;
  for (const reward of CHEST_REWARDS) {
    roll -= reward.weight;
    if (roll <= 0) {
      if (reward.type === "xp") return { type: "xp", amount: reward.amount };
      return { type: "powerup", powerup: reward.powerup };
    }
  }
  return { type: "xp", amount: 50 };
}

export function shouldInsertChest(luckyActive) {
  const rate = DEV_CHEST_RATE ?? (luckyActive ? CHEST_LUCKY_RATE : CHEST_BASE_RATE);
  return Math.random() < rate;
}

export function rollLuckyJackpot() {
  if (Math.random() < 0.1) {
    return 50 + Math.floor(Math.random() * 51); // 50-100
  }
  return 0;
}
