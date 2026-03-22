import { useEffect } from "react";
import { StyleSheet } from "react-native";
import Animated, {
  useSharedValue,
  useAnimatedStyle,
  withTiming,
  withDelay,
  withSequence,
  runOnJS,
} from "react-native-reanimated";
import { useXp } from "../context/XpContext";
import palette from "../theme/palette";

export default function SpreeToast() {
  const { pendingToast, setPendingToast } = useXp();
  const translateY = useSharedValue(-80);
  const opacity = useSharedValue(0);

  useEffect(() => {
    if (!pendingToast) return;
    translateY.value = -80;
    opacity.value = 0;

    translateY.value = withSequence(
      withTiming(0, { duration: 300 }),
      withDelay(1500, withTiming(-80, { duration: 300 }, () => {
        runOnJS(setPendingToast)(null);
      }))
    );
    opacity.value = withSequence(
      withTiming(1, { duration: 300 }),
      withDelay(1500, withTiming(0, { duration: 300 }))
    );
  }, [pendingToast]);

  const animatedStyle = useAnimatedStyle(() => ({
    transform: [{ translateY: translateY.value }],
    opacity: opacity.value,
  }));

  if (!pendingToast) return null;

  return (
    <Animated.View style={[styles.toast, animatedStyle]}>
      <Animated.Text style={styles.text}>
        {pendingToast.message}
      </Animated.Text>
    </Animated.View>
  );
}

const styles = StyleSheet.create({
  toast: {
    position: "absolute",
    top: 60,
    left: 24,
    right: 24,
    backgroundColor: palette.spreeToast,
    borderRadius: 12,
    paddingVertical: 10,
    paddingHorizontal: 16,
    alignItems: "center",
  },
  text: {
    color: palette.white,
    fontWeight: "bold",
    fontSize: 16,
    letterSpacing: 1,
  },
});
