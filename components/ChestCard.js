import { useState, useRef, useCallback } from "react";
import { View, Dimensions, StyleSheet, Pressable } from "react-native";
import { Text, useTheme } from "react-native-paper";
import Animated, {
  useSharedValue,
  useAnimatedStyle,
  withTiming,
  withSequence,
  withDelay,
  withRepeat,
  runOnJS,
  Easing,
} from "react-native-reanimated";
import Svg, {
  Polygon,
  Circle,
  Line,
  Defs,
  RadialGradient,
  Stop,
} from "react-native-svg";
import { rollChestReward } from "../lib/xpEngine";
import { useXp } from "../context/XpContext";

const { height: SCREEN_HEIGHT } = Dimensions.get("window");

const CONFETTI_COLORS = [
  "#00E5FF",
  "#7C4DFF",
  "#FFD700",
  "#FF4081",
  "#69F0AE",
];
const PARTICLE_COUNT = 12;

const POWERUP_LABELS = {
  double: "Double Points — 20 min!",
  frenzy: "Frenzy Mode — 15 min!",
  lucky: "Lucky Charm — 10 min!",
};

function randomInRange(min, max) {
  return min + Math.random() * (max - min);
}

// Pre-generate confetti targets so each particle has a fixed trajectory
function generateTargets() {
  return Array.from({ length: PARTICLE_COUNT }, () => ({
    tx: randomInRange(-140, 140),
    ty: randomInRange(-180, 60),
    tr: randomInRange(360, 720),
  }));
}

export default function ChestCard() {
  const theme = useTheme();
  const { activatePowerup, addXp } = useXp();
  const tapCount = useRef(0);
  const [phase, setPhase] = useState("idle");
  const [reward, setReward] = useState(null);
  const [crackCount, setCrackCount] = useState(0);
  const confettiTargets = useRef(generateTargets()).current;

  // All shared values (only 8 total)
  const crystalScale = useSharedValue(1);
  const crystalOpacity = useSharedValue(1);
  const glowOpacity = useSharedValue(0.3);
  const shakeX = useSharedValue(0);
  const ctaOpacity = useSharedValue(1);
  const confettiProgress = useSharedValue(0);
  const rewardOpacity = useSharedValue(0);
  const rewardTranslateY = useSharedValue(20);

  // Idle pulse on mount
  const hasStartedPulse = useRef(false);
  if (!hasStartedPulse.current) {
    hasStartedPulse.current = true;
    crystalScale.value = withRepeat(
      withSequence(
        withTiming(1.03, { duration: 1500 }),
        withTiming(1.0, { duration: 1500 })
      ),
      -1
    );
    glowOpacity.value = withRepeat(
      withSequence(
        withTiming(0.6, { duration: 1500 }),
        withTiming(0.3, { duration: 1500 })
      ),
      -1
    );
  }

  const onRevealed = useCallback(() => setPhase("revealed"), []);

  const handleTap = () => {
    if (tapCount.current >= 4) return;
    tapCount.current += 1;
    const t = tapCount.current;

    if (t <= 3) {
      const amp = t * 6;
      shakeX.value = withSequence(
        withTiming(-amp, { duration: 40 }),
        withTiming(amp, { duration: 40 }),
        withTiming(-amp / 2, { duration: 40 }),
        withTiming(0, { duration: 80 })
      );
      setCrackCount(t);
      glowOpacity.value = withTiming(0.3 + t * 0.2, { duration: 200 });
      if (t === 3) ctaOpacity.value = withTiming(0, { duration: 200 });
      setPhase("cracking");
    }

    if (t === 4) {
      const r = rollChestReward();
      setReward(r);
      if (r.type === "xp") addXp(r.amount);
      else activatePowerup(r.powerup);

      // Flash + fade crystal
      crystalScale.value = withTiming(1.15, { duration: 100 });
      crystalOpacity.value = withSequence(
        withTiming(1, { duration: 100 }),
        withTiming(0, { duration: 150 })
      );
      glowOpacity.value = withTiming(0, { duration: 200 });
      setPhase("shattered");

      // Single progress value drives all confetti (0 → 1)
      confettiProgress.value = 0;
      confettiProgress.value = withTiming(1, {
        duration: 800,
        easing: Easing.out(Easing.cubic),
      }, () => runOnJS(onRevealed)());

      // Reveal reward text
      rewardOpacity.value = withDelay(700, withTiming(1, { duration: 300 }));
      rewardTranslateY.value = withDelay(700, withTiming(0, { duration: 300 }));
    }
  };

  // Animated styles
  const crystalContainerStyle = useAnimatedStyle(() => ({
    transform: [
      { translateX: shakeX.value },
      { scale: crystalScale.value },
    ],
    opacity: crystalOpacity.value,
  }));

  const glowStyle = useAnimatedStyle(() => ({
    opacity: glowOpacity.value,
  }));

  const ctaStyle = useAnimatedStyle(() => ({ opacity: ctaOpacity.value }));

  const rewardAnimStyle = useAnimatedStyle(() => ({
    opacity: rewardOpacity.value,
    transform: [{ translateY: rewardTranslateY.value }],
  }));

  const rewardLabel = reward
    ? reward.type === "xp"
      ? `+${reward.amount} XP`
      : POWERUP_LABELS[reward.powerup] || reward.powerup
    : "";
  const rewardColor = reward?.type === "xp" ? "#FFD700" : "#BB86FC";

  return (
    <View
      style={[styles.container, { backgroundColor: theme.colors.background }]}
    >
      {phase === "revealed" ? (
        <Animated.View style={[styles.rewardContainer, rewardAnimStyle]}>
          <Text
            variant="headlineMedium"
            style={{ color: rewardColor, fontWeight: "bold" }}
          >
            {rewardLabel}
          </Text>
          <Text
            variant="bodyMedium"
            style={{ color: theme.colors.onSurfaceVariant }}
          >
            Reward claimed
          </Text>
        </Animated.View>
      ) : (
        <Pressable onPress={handleTap} style={styles.crystalContainer}>
          {/* Glow layer */}
          <Animated.View style={[styles.svgAbsolute, glowStyle]}>
            <Svg width={180} height={200} viewBox="0 0 180 200">
              <Defs>
                <RadialGradient id="glow" cx="50%" cy="50%" r="50%">
                  <Stop offset="0%" stopColor="#00E5FF" stopOpacity={0.6} />
                  <Stop offset="100%" stopColor="#7C4DFF" stopOpacity={0} />
                </RadialGradient>
              </Defs>
              <Circle r={80} cx={90} cy={100} fill="url(#glow)" />
            </Svg>
          </Animated.View>

          {/* Crystal + crack lines */}
          <Animated.View style={crystalContainerStyle}>
            <Svg width={180} height={200} viewBox="0 0 180 200">
              <Polygon
                points="90,20 160,70 140,160 40,160 20,70"
                fill="#311B92"
              />
              <Polygon
                points="90,30 150,75 130,150 50,150 30,75"
                fill="#7C4DFF"
              />
              <Polygon
                points="90,40 140,80 125,145 55,145 40,80"
                fill="#00E5FF"
              />
              {crackCount >= 1 && (
                <Line x1={70} y1={90} x2={130} y2={50} stroke="#FFF" strokeWidth={2} />
              )}
              {crackCount >= 2 && (
                <Line x1={90} y1={60} x2={50} y2={150} stroke="#FFF" strokeWidth={2} />
              )}
              {crackCount >= 3 && (
                <Line x1={100} y1={100} x2={150} y2={140} stroke="#FFF" strokeWidth={2} />
              )}
            </Svg>
          </Animated.View>

          {/* CTA text */}
          {phase !== "shattered" && (
            <Animated.View style={[styles.ctaContainer, ctaStyle]}>
              <Text
                variant="bodyLarge"
                style={{ color: theme.colors.onSurfaceVariant }}
              >
                Tap to crack!
              </Text>
            </Animated.View>
          )}

          {/* Confetti — driven by single confettiProgress shared value */}
          {phase === "shattered" &&
            confettiTargets.map((target, i) => (
              <ConfettiParticle
                key={i}
                progress={confettiProgress}
                target={target}
                color={CONFETTI_COLORS[i % CONFETTI_COLORS.length]}
              />
            ))}
        </Pressable>
      )}
    </View>
  );
}

function ConfettiParticle({ progress, target, color }) {
  const style = useAnimatedStyle(() => {
    const p = progress.value;
    return {
      opacity: 1 - p,
      transform: [
        { translateX: target.tx * p },
        { translateY: target.ty * p },
        { rotate: `${target.tr * p}deg` },
        { scale: 1 - p * 0.6 },
      ],
    };
  });

  return (
    <Animated.View style={[styles.particle, { backgroundColor: color }, style]} />
  );
}

const styles = StyleSheet.create({
  container: {
    height: SCREEN_HEIGHT,
    justifyContent: "center",
    alignItems: "center",
    paddingHorizontal: 24,
  },
  crystalContainer: {
    alignItems: "center",
    justifyContent: "center",
    width: 180,
    height: 200,
  },
  svgAbsolute: {
    position: "absolute",
  },
  ctaContainer: {
    marginTop: 16,
    alignItems: "center",
  },
  rewardContainer: {
    alignItems: "center",
    gap: 8,
  },
  particle: {
    position: "absolute",
    width: 8,
    height: 8,
    borderRadius: 2,
  },
});
