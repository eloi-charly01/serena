import React from "react";
import { StyleSheet, Text, View, useWindowDimensions } from "react-native";
import Svg, { Circle, Line, Polyline, Text as SvgText } from "react-native-svg";

type ChartPoint = {
  label: string;
  value: number;
};

type PiePoint = {
  label: string;
  value: number;
  color: string;
};

export function LineChartCard({ data }: { data: ChartPoint[] }) {
  const { width: windowWidth } = useWindowDimensions();
  const width = Math.max(windowWidth - 80, 260);
  const height = 210;
  const padding = 24;
  const chartHeight = 110;
  const innerWidth = width - padding * 2;
  const maxValue = Math.max(...data.map((point) => point.value), 1);

  const points = data
    .map((point, index) => {
      const x =
        data.length === 1
          ? width / 2
          : padding + (index * innerWidth) / (data.length - 1);
      const y = padding + chartHeight - (point.value / maxValue) * chartHeight;
      return `${x},${y}`;
    })
    .join(" ");

  return (
    <View style={styles.card}>
      <Text style={styles.cardTitle}>Evolution du temps passe</Text>
      <Svg width={width} height={height}>
        {[0, 1, 2, 3].map((step) => {
          const y = padding + (step * chartHeight) / 3;
          return (
            <Line
              key={step}
              x1={padding}
              x2={width - padding}
              y1={y}
              y2={y}
              stroke="#d8e7ec"
              strokeWidth={1}
            />
          );
        })}

        <Polyline
          points={points}
          fill="none"
          stroke="#2b7060"
          strokeWidth={3}
          strokeLinejoin="round"
          strokeLinecap="round"
        />

        {data.map((point, index) => {
          const x =
            data.length === 1
              ? width / 2
              : padding + (index * innerWidth) / (data.length - 1);
          const y =
            padding + chartHeight - (point.value / maxValue) * chartHeight;

          return (
            <React.Fragment key={`${point.label}-${index}`}>
              <Circle cx={x} cy={y} r={4} fill="#2b7060" />
              <SvgText
                x={x}
                y={height - 24}
                fontSize="11"
                fill="#5d6d74"
                textAnchor="middle"
              >
                {point.label}
              </SvgText>
            </React.Fragment>
          );
        })}
      </Svg>
    </View>
  );
}

export function ComparisonBarChart({ data }: { data: ChartPoint[] }) {
  const maxValue = Math.max(...data.map((point) => point.value), 1);

  return (
    <View style={styles.card}>
      <Text style={styles.cardTitle}>Comparaison des periodes</Text>
      <View style={styles.barChartRow}>
        {data.map((point) => {
          const barHeight = Math.max((point.value / maxValue) * 120, 10);

          return (
            <View key={point.label} style={styles.barColumn}>
              <Text style={styles.barValue}>{point.value}</Text>
              <View style={styles.barTrack}>
                <View style={[styles.barFill, { height: barHeight }]} />
              </View>
              <Text style={styles.barLabel}>{point.label}</Text>
            </View>
          );
        })}
      </View>
    </View>
  );
}

export function PieChartCard({ data }: { data: PiePoint[] }) {
  const { width: windowWidth } = useWindowDimensions();
  const size = Math.min(windowWidth - 120, 220);
  const radius = size / 2 - 18;
  const strokeWidth = 24;
  const circumference = 2 * Math.PI * radius;
  const total = Math.max(
    data.reduce((sum, item) => sum + item.value, 0),
    1,
  );

  let strokeOffset = 0;

  return (
    <View style={styles.card}>
      <Text style={styles.cardTitle}>Repartition des usages</Text>

      <View style={styles.pieLayout}>
        <Svg width={size} height={size}>
          <Circle
            cx={size / 2}
            cy={size / 2}
            r={radius}
            stroke="#edf3f5"
            strokeWidth={strokeWidth}
            fill="transparent"
          />

          {data.map((slice) => {
            const dash = (slice.value / total) * circumference;
            const circle = (
              <Circle
                key={slice.label}
                cx={size / 2}
                cy={size / 2}
                r={radius}
                stroke={slice.color}
                strokeWidth={strokeWidth}
                fill="transparent"
                strokeDasharray={`${dash} ${circumference - dash}`}
                strokeDashoffset={-strokeOffset}
                rotation={-90}
                origin={`${size / 2}, ${size / 2}`}
              />
            );
            strokeOffset += dash;
            return circle;
          })}
        </Svg>

        <View style={styles.legendList}>
          {data.map((slice) => (
            <View key={slice.label} style={styles.legendRow}>
              <View
                style={[styles.legendSwatch, { backgroundColor: slice.color }]}
              />
              <Text style={styles.legendText}>
                {slice.label} ({slice.value})
              </Text>
            </View>
          ))}
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: "#fff",
    borderRadius: 20,
    padding: 18,
    gap: 14,
  },
  cardTitle: {
    fontSize: 18,
    fontWeight: "700",
    color: "#16333d",
  },
  barChartRow: {
    flexDirection: "row",
    justifyContent: "space-around",
    alignItems: "flex-end",
    minHeight: 180,
    paddingTop: 12,
  },
  barColumn: {
    alignItems: "center",
    gap: 8,
    flex: 1,
  },
  barTrack: {
    width: 56,
    height: 128,
    backgroundColor: "#edf3f5",
    borderRadius: 20,
    justifyContent: "flex-end",
    overflow: "hidden",
  },
  barFill: {
    width: "100%",
    backgroundColor: "#2b7060",
    borderRadius: 20,
  },
  barValue: {
    fontSize: 16,
    fontWeight: "700",
    color: "#16333d",
  },
  barLabel: {
    fontSize: 12,
    color: "#5d6d74",
    textAlign: "center",
  },
  pieLayout: {
    alignItems: "center",
    gap: 16,
  },
  legendList: {
    width: "100%",
    gap: 10,
  },
  legendRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: 10,
  },
  legendSwatch: {
    width: 12,
    height: 12,
    borderRadius: 999,
  },
  legendText: {
    color: "#38525a",
    fontSize: 14,
  },
});
