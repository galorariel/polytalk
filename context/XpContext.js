import { createContext, useContext, useState, useEffect, useRef, useCallback } from "react";
import { getXpData, saveXpData, getStreakMultiplier } from "../lib/xpStorage";
import { calculateVoteXp, BONUS_XP, rollLuckyJackpot } from "../lib/xpEngine";

const XpContext = createContext(null);

const POWERUP_DURATIONS = { double: 20 * 60 * 1000, frenzy: 15 * 60 * 1000, lucky: 10 * 60 * 1000 };

function todayStr() {
  return new Date().toISOString().slice(0, 10);
}

export function XpProvider({ children }) {
  const [totalXp, setTotalXp] = useState(0);
  const [streakCount, setStreakCount] = useState(0);
  const [highestSpree, setHighestSpree] = useState(0);
  const [lastVoteDate, setLastVoteDate] = useState(null);

  const [spreeCount, setSpreeCount] = useState(0);
  const [activePowerups, setActivePowerups] = useState([]);
  const [pendingXpAnimation, setPendingXpAnimation] = useState(null);
  const [pendingToast, setPendingToast] = useState(null);

  const loaded = useRef(false);

  // Load persisted data on mount
  useEffect(() => {
    getXpData().then((data) => {
      setTotalXp(data.totalXp);
      setStreakCount(data.streakCount);
      setHighestSpree(data.highestSpree);
      setLastVoteDate(data.lastVoteDate);
      loaded.current = true;
    });
  }, []);

  // Persist when values change
  useEffect(() => {
    if (!loaded.current) return;
    saveXpData({ totalXp, streakCount, lastVoteDate, highestSpree });
  }, [totalXp, streakCount, lastVoteDate, highestSpree]);

  // Clear expired powerups every second
  useEffect(() => {
    const interval = setInterval(() => {
      setActivePowerups((prev) => {
        const now = Date.now();
        const filtered = prev.filter((p) => p.expiresAt > now);
        return filtered.length === prev.length ? prev : filtered;
      });
    }, 1000);
    return () => clearInterval(interval);
  }, []);

  const streakMultiplier = getStreakMultiplier(streakCount);

  const hasPowerup = useCallback(
    (type) => activePowerups.some((p) => p.type === type),
    [activePowerups]
  );

  const updateStreak = useCallback(() => {
    const today = todayStr();
    if (lastVoteDate === today) return;

    const yesterday = new Date();
    yesterday.setDate(yesterday.getDate() - 1);
    const yesterdayStr = yesterday.toISOString().slice(0, 10);

    if (lastVoteDate === yesterdayStr) {
      setStreakCount((prev) => prev + 1);
    } else if (lastVoteDate !== today) {
      setStreakCount(1);
    }
    setLastVoteDate(today);
  }, [lastVoteDate]);

  const addXp = useCallback((amount, label) => {
    setTotalXp((prev) => prev + amount);
    setPendingXpAnimation({ amount, label, key: Date.now() });
  }, []);

  const awardVoteXp = useCallback(() => {
    updateStreak();
    const newSpree = spreeCount + 1;
    setSpreeCount(newSpree);

    if (newSpree > highestSpree) {
      setHighestSpree(newSpree);
    }

    const doublePoints = hasPowerup("double");
    const frenzy = hasPowerup("frenzy");
    const lucky = hasPowerup("lucky");

    const currentMultiplier = getStreakMultiplier(
      lastVoteDate === todayStr() ? streakCount : lastVoteDate === (() => {
        const y = new Date(); y.setDate(y.getDate() - 1); return y.toISOString().slice(0, 10);
      })() ? streakCount + 1 : 1
    );

    const { base, spreeBonus, total } = calculateVoteXp({
      streakMultiplier: currentMultiplier,
      doublePoints,
      spreeCount: newSpree,
      frenzy,
    });

    // Lucky jackpot
    let jackpot = 0;
    if (lucky) {
      jackpot = rollLuckyJackpot();
    }

    const finalTotal = total + jackpot;
    addXp(finalTotal);

    if (spreeBonus > 0) {
      const milestoneLabel = frenzy
        ? `Frenzy ${newSpree}x! +${spreeBonus} XP`
        : `On fire! ${newSpree}x streak! +${spreeBonus} XP`;
      setPendingToast({ message: milestoneLabel, key: Date.now() });
    }

    if (jackpot > 0) {
      setTimeout(() => {
        setPendingToast({ message: `Lucky Jackpot! +${jackpot} XP`, key: Date.now() });
      }, 1600);
    }
  }, [spreeCount, highestSpree, streakCount, lastVoteDate, hasPowerup, updateStreak, addXp]);

  const awardBonusXp = useCallback((action) => {
    const amount = BONUS_XP[action];
    if (amount) {
      const doublePoints = hasPowerup("double");
      const finalAmount = doublePoints ? amount * 2 : amount;
      addXp(finalAmount);
    }
  }, [hasPowerup, addXp]);

  const activatePowerup = useCallback((type) => {
    const duration = POWERUP_DURATIONS[type];
    if (!duration) return;
    setActivePowerups((prev) => {
      // Remove existing of same type, add new
      const filtered = prev.filter((p) => p.type !== type);
      return [...filtered, { type, expiresAt: Date.now() + duration }];
    });
  }, []);

  const clearExpiredPowerups = useCallback(() => {
    const now = Date.now();
    setActivePowerups((prev) => prev.filter((p) => p.expiresAt > now));
  }, []);

  return (
    <XpContext.Provider
      value={{
        totalXp,
        streakCount,
        streakMultiplier,
        highestSpree,
        spreeCount,
        activePowerups,
        pendingXpAnimation,
        pendingToast,
        awardVoteXp,
        awardBonusXp,
        addXp,
        activatePowerup,
        clearExpiredPowerups,
        setPendingXpAnimation,
        setPendingToast,
      }}
    >
      {children}
    </XpContext.Provider>
  );
}

export function useXp() {
  const ctx = useContext(XpContext);
  if (!ctx) throw new Error("useXp must be used within XpProvider");
  return ctx;
}
