import { Text, View } from "react-native";

type RocketsHeaderProps = {
  title: string;
};

const stylesTailwind = {
  container: "px-5 pt-6",
  title:
    "text-[46px] font-extrabold leading-[48px] tracking-[-1.6px] text-[#f8f9fe]",
};

export default function RocketsHeader({ title }: RocketsHeaderProps) {
  return (
    <View className={stylesTailwind.container}>
      <Text className={stylesTailwind.title}>{title}</Text>
    </View>
  );
}