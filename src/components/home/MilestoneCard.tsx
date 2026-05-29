import { Text, View } from "react-native";

type MilestoneCardProps = {
  year: string;
  title: string;
};

export default function MilestoneCard({ year, title }: MilestoneCardProps) {
  return (
    <View className={stylesTailwind.card}>
      <Text className={stylesTailwind.year}>{year}</Text>
      <Text className={stylesTailwind.title}>{title}</Text>
    </View>
  );
}

const stylesTailwind = {
  card: "mr-3 w-[150px] rounded-2xl border border-white/10 bg-[#1a1c2c]/95 px-[14px] py-4",
  year: "mb-2 text-lg font-extrabold tracking-[0.3px] text-[#17d3ff]",
  title: "text-xs font-medium leading-[17px] text-[#d7d9e6]",
};
