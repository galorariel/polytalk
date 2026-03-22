import { View, StyleSheet } from "react-native";
import { Text } from "react-native-paper";
import Svg, { Defs, LinearGradient, Stop, Path, Line, Circle } from "react-native-svg";
import palette from "../theme/palette";

const SIZE = 240;
const STROKE_WIDTH = 18;
const RADIUS = (SIZE - STROKE_WIDTH) / 2;
const CENTER_X = SIZE / 2;
const CENTER_Y = SIZE / 2;
const NEEDLE_LENGTH = RADIUS - STROKE_WIDTH / 2 - 8;

// Build a full semicircle arc path (left to right, 180deg to 0deg)
function semiArcPath() {
  const left = { x: CENTER_X - RADIUS, y: CENTER_Y };
  const right = { x: CENTER_X + RADIUS, y: CENTER_Y };
  return `M ${left.x} ${left.y} A ${RADIUS} ${RADIUS} 0 1 1 ${right.x} ${right.y}`;
}

export default function BiasGauge({ score }) {
  // Needle angle: 0% = left (PI), 100% = right (0)
  const angle = Math.PI * (1 - score / 100);
  const needleEndX = CENTER_X + NEEDLE_LENGTH * Math.cos(angle);
  const needleEndY = CENTER_Y - NEEDLE_LENGTH * Math.sin(angle);

  return (
    <View style={styles.container}>
      <Svg width={SIZE} height={SIZE / 2 + STROKE_WIDTH}>
        <Defs>
          <LinearGradient id="gaugeGrad" x1="0" y1="0" x2="1" y2="0">
            <Stop offset="0" stopColor={palette.secondary} />
            <Stop offset="0.5" stopColor={palette.accent} />
            <Stop offset="1" stopColor={palette.primary} />
          </LinearGradient>
        </Defs>
        <Path
          d={semiArcPath()}
          stroke="url(#gaugeGrad)"
          strokeWidth={STROKE_WIDTH}
          fill="none"
          strokeLinecap="round"
        />
        <Line
          x1={CENTER_X}
          y1={CENTER_Y}
          x2={needleEndX}
          y2={needleEndY}
          stroke={palette.white}
          strokeWidth={3}
          strokeLinecap="round"
        />
        <Circle cx={CENTER_X} cy={CENTER_Y} r={6} fill={palette.white} />
      </Svg>
      <View style={styles.labels}>
        <Text variant="labelSmall" style={styles.label}>
          Independent
        </Text>
        <Text variant="labelSmall" style={styles.label}>
          Follower
        </Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    alignItems: "center",
  },
  labels: {
    flexDirection: "row",
    justifyContent: "space-between",
    width: SIZE,
    marginTop: 4,
  },
  label: {
    color: palette.textMuted,
  },
});
