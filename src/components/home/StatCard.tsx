import { Text, View } from "react-native";

type StatCardProps = {
  value: string;
  label: string;
  accent?: string;
};

export default function StatCard({
  value,
  label,
  accent = "#f5f7ff",
}: StatCardProps) {
  return (
    <View className={stylesTailwind.card}>
      <Text className={stylesTailwind.value} style={{ color: accent }}>
        {value}
      </Text>
      <Text className={stylesTailwind.label}>{label}</Text>
    </View>
  );
}

const stylesTailwind = {
  card: "w-full min-w-0 rounded-2xl border border-white/10 bg-[#1a1c2c]/95 px-4 py-[18px] shadow-[0px_10px_24px_rgba(0,0,0,0.18)] mb-3 w-[46%]",
  value: "mb-2 text-[28px] font-extrabold leading-8 tracking-[-0.5px]",
  label: "text-xs font-medium text-[#b4b9cc]",
};
