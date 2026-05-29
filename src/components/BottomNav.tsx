import { View, Text } from "react-native";

const stylesTailwind = {
  bottomNav:
    "absolute bottom-0 left-0 right-0 h-[74px] flex-row items-center justify-around border-t border-white/5 bg-[#1a1b29] px-6",
  navButton: "w-[74px] items-center justify-center",
  navIcon: "text-[23px] font-medium leading-7 text-[#878ca2]",
  navIconActive: "text-[#17d3ff]",
  navDot: "mt-1 h-1 w-1 rounded-full bg-[#17d3ff]",
  navDotGhost: "mt-1 h-1 w-1 rounded-full bg-transparent",
};
export default function BottomNav() {
  return (
    <View className={stylesTailwind.bottomNav}>
      <NavButton label="⌂" active />
      <NavButton label="≡" />
      <NavButton label="↗" />
    </View>
  );
}

function NavButton({
  label,
  active = false,
}: {
  label: string;
  active?: boolean;
}) {
  return (
    <View className={stylesTailwind.navButton}>
      <Text
        className={`${stylesTailwind.navIcon} ${active ? stylesTailwind.navIconActive : ""}`}
      >
        {label}
      </Text>
      {active ? (
        <View className={stylesTailwind.navDot} />
      ) : (
        <View className={stylesTailwind.navDotGhost} />
      )}
    </View>
  );
}
