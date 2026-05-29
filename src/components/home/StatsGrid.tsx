import StatCard from "./StatCard";
import { View } from "react-native";
import { formatCompactNumber } from "../../lib/utils";

const stylesTailwind = {
  grid: "mb-6 flex-row flex-wrap justify-between",
  statsGrid: "mb-6 flex-row flex-wrap justify-between",
};

export default function StatsGrid({ stats }: { stats: any }) {
  return (
    <View className={stylesTailwind.statsGrid}>
      <StatCard
        value={formatCompactNumber(stats.totalLaunches)}
        label="Total Launches"
      />
      <StatCard
        value={`${stats.successRate}%`}
        label="Success Rate"
        accent="#17d3ff"
      />
      <StatCard
        value={formatCompactNumber(stats.landedLaunches)}
        label="Landed"
      />
      <StatCard
        value={formatCompactNumber(stats.reflownLaunches)}
        label="Reflown"
      />
    </View>
  );
}
