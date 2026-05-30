import { Text, View } from "react-native";

const stylesTailwind = {
  card: "mt-2 rounded-[20px] border border-white/10 bg-[#11131f]/95 px-5 py-6",
  icon: "text-[26px] text-[#17d3ff]",
  title: "mt-3 text-[17px] font-bold text-[#f5f7ff]",
  text: "mt-2 text-[13px] leading-5 text-[#a4a9bf]",
};

export default function LaunchEmptyState({
  title,
  description,
}: {
  title: string;
  description: string;
}) {
  return (
    <View className={stylesTailwind.card}>
      <Text className={stylesTailwind.icon}>⌁</Text>
      <Text className={stylesTailwind.title}>{title}</Text>
      <Text className={stylesTailwind.text}>{description}</Text>
    </View>
  );
}
