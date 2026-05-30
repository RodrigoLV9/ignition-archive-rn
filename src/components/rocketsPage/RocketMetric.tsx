import { View, Text } from "react-native";

type RocketMetricProps = {
  label: string;
  value: string;
  progress: number;
};

const stylesTailwind = {
  row: "mb-4",
  header: "flex-row items-end justify-between gap-3",
  label:
    "text-[12px] font-semibold uppercase tracking-[1.4px] text-[#8f94a8]",
  value: "text-[18px] font-bold tracking-[-0.3px] text-[#f8f9fe]",
  track: "mt-2 h-1.5 overflow-hidden rounded-full bg-white/8",
  fill: "h-full rounded-full bg-[#17d3ff]",
};

export default function RocketMetric({
  label,
  value,
  progress,
}: RocketMetricProps) {
  const normalizedProgress = Math.min(1, Math.max(progress, 0));

  return (
    <View className={stylesTailwind.row}>
      <View className={stylesTailwind.header}>
        <Text className={stylesTailwind.label}>{label}</Text>
        <Text className={stylesTailwind.value}>{value}</Text>
      </View>

      <View className={stylesTailwind.track}>
        <View
          className={stylesTailwind.fill}
          style={{ width: `${Math.max(0.12, normalizedProgress) * 100}%` }}
        />
      </View>
    </View>
  );
}