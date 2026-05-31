import { Pressable, Text, View } from "react-native";
import LaunchStatusBadge from "./LaunchStatusBadge";
import { Link } from "expo-router";
type LaunchCardProps = {
  initials: string;
  accentColor: string;
  missionName: string;
  rocketName: string;
  dateLabel: string;
  id: string;
  status: "success" | "failed" | "upcoming";
};

const stylesTailwind = {
  card: "mb-3 rounded-[18px] border border-white/8 bg-[#1a1c2c] px-4 py-4 shadow-[0_14px_30px_rgba(0,0,0,0.25)]",
  row: "flex-row items-center",
  badge:
    "h-14 w-14 items-center justify-center rounded-full border border-white/5",
  badgeText: "text-[13px] font-bold tracking-[1px] text-white",
  body: "ml-4 flex-1 pr-3",
  title: "text-[17px] font-bold text-[#f6f8ff]",
  meta: "mt-1 text-[13px] text-[#9096ab]",
  date: "mt-1 text-[13px] text-[#9096ab]",
};

export default function LaunchCard({
  initials,
  accentColor,
  missionName,
  rocketName,
  dateLabel,
  id,
  status,
}: LaunchCardProps) {
  return (
    <Link href={`/${id}`} asChild>
      <Pressable className={stylesTailwind.card}>
        <View className={stylesTailwind.row}>
          <View
            className={stylesTailwind.badge}
            style={{ backgroundColor: accentColor }}
          >
            <Text className={stylesTailwind.badgeText}>{initials}</Text>
          </View>

          <View className={stylesTailwind.body}>
            <Text className={stylesTailwind.title}>{missionName}</Text>
            <Text className={stylesTailwind.meta}>Rocket: {rocketName}</Text>
            <Text className={stylesTailwind.date}>{dateLabel}</Text>
          </View>
          <LaunchStatusBadge status={status} />
        </View>
      </Pressable>
    </Link>
  );
}
