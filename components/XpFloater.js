import { useEffect } from "react";
import { StyleSheet } from "react-native";
import Animated, {
  useSharedValue,
  useAnimatedStyle,
  withTiming,
  withSequence,
  withDelay,
  runOnJS,
} from "react-native-reanimated";
import { useXp } from "../context/XpContext";

export default function XpFloater() {
  const { pendingXpAnimation, setPendingXpAnimation } = useXp();
  const opacity = useSharedValue(0);
  const translateY = useSharedValue(0);

  useEffect(() => {
    if (!pendingXpAnimation) return;
    opacity.value = 0;
    translateY.value = 0;

    opacity.value = withSequence(
      withTiming(1, { duration: 150 }),
      withDelay(400, withTiming(0, { duration: 250 }, () => {
        runOnJS(setPendingXpAnimation)(null);
      }))
    );
    translateY.value = withTiming(-100, { duration: 800 });
  }, [pendingXpAnimation]);

  const animatedStyle = useAnimatedStyle(() => ({
    opacity: opacity.value,
    transform: [{ translateY: translateY.value }],
  }));

  if (!pendingXpAnimation) return null;

  return (
    <Animated.Text style={[styles.floater, animatedStyle]}>
      +{pendingXpAnimation.amount} XP
    </Animated.Text>
  );
}

const styles = StyleSheet.create({
  floater: {
    position: "absolute",
    alignSelf: "center",
    top: "45%",
    fontSize: 28,
    fontWeight: "bold",
    color: "#FFD700",
    textShadowColor: "rgba(0,0,0,0.6)",
    textShadowOffset: { width: 0, height: 2 },
    textShadowRadius: 4,
  },
});
