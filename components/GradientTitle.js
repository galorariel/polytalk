import { StyleSheet } from "react-native";
import { Text } from "react-native-paper";
import { LinearGradient } from "expo-linear-gradient";
import MaskedView from "@react-native-masked-view/masked-view";
import Animated, {
  useSharedValue,
  useAnimatedStyle,
  withRepeat,
  withTiming,
  cancelAnimation,
  Easing,
} from "react-native-reanimated";
import { useEffect } from "react";
import palette from "../theme/palette";

const AnimatedLinearGradient = Animated.createAnimatedComponent(LinearGradient);

const FONT_FAMILY = "WDXLLubrifontSC";

export default function GradientTitle({ text = "Politalk", fontSize = 26 }) {
  const offset = useSharedValue(0);

  // One "segment" is 1/3 of the gradient (the pattern repeats every segment)
  const segment = fontSize * text.length;
  const gradientWidth = segment * 3;

  useEffect(() => {
    offset.value = 0;
    offset.value = withRepeat(
      withTiming(-segment, {
        duration: 3000,
        easing: Easing.linear,
      }),
      -1, // infinite
      true // reverse — smoothly ping-pongs back and forth
    );
    return () => cancelAnimation(offset);
  }, []);

  const animatedStyle = useAnimatedStyle(() => ({
    transform: [{ translateX: offset.value }],
  }));

  return (
    <MaskedView
      maskElement={
        <Text
          style={{
            fontSize,
            lineHeight: fontSize * 1.3,
            fontFamily: FONT_FAMILY,
            fontWeight: "800",
            textAlign: "center",
          }}
        >
          {text}
        </Text>
      }
    >
      <AnimatedLinearGradient
        colors={[palette.primary, palette.secondary, palette.primary]}
        start={{ x: 0, y: 0 }}
        end={{ x: 1, y: 0 }}
        style={[
          { width: gradientWidth, height: fontSize * 1.4 },
          animatedStyle,
        ]}
      />
    </MaskedView>
  );
}
