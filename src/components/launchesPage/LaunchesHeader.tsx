import { Text, View } from "react-native";

const stylesTailwind = {
  wrapper: "mb-4",
  eyebrow:
    "mb-2 text-[12px] font-bold uppercase tracking-[1.6px] text-[#17d3ff]",
  title: "text-[28px] font-extrabold tracking-[-1px] text-[#f7f9ff]",
  subtitle: "mt-2 text-[13px] leading-5 text-[#a1a7bd]",
};

export default function LaunchesHeader({ total }: { total: number }) {
  return (
    <View className={stylesTailwind.wrapper}>
      <Text className={stylesTailwind.eyebrow}>SpaceX archive</Text>
      <Text className={stylesTailwind.title}>Launches</Text>
      <Text className={stylesTailwind.subtitle}>
        Browse {total} archived missions, filter by outcome and inspect each
        launch at a glance.
      </Text>
    </View>
  );
}
