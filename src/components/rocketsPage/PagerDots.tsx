import { View } from "react-native";

type PagerDotsProps = {
  activeIndex: number;
  count: number;
};

const stylesTailwind = {
  row: "flex-row items-center justify-center gap-2 py-4",
  dot: "h-2 w-2 rounded-full bg-white/18",
  dotActive: "h-2.5 w-8 rounded-full bg-[#f5f7ff]",
};

export default function PagerDots({ activeIndex, count }: PagerDotsProps) {
  return (
    <View className={stylesTailwind.row}>
      {Array.from({ length: count }).map((_, index) => (
        <View
          key={`rocket-dot-${index}`}
          className={index === activeIndex ? stylesTailwind.dotActive : stylesTailwind.dot}
        />
      ))}
    </View>
  );
}