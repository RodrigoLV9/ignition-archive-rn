import { View, Text } from "react-native";
import { Link } from "expo-router";
import AntDesign from "@expo/vector-icons/AntDesign";
import MaterialIcons from "@expo/vector-icons/MaterialIcons";
import Ionicons from "@expo/vector-icons/Ionicons";
type BottomNavKey = "home" | "launches" | "rockets";
const icons = {
  home: <AntDesign name="home" size={20} color="lightblue" />,
  launches: <MaterialIcons name="timeline" size={20} color="lightblue" />,
  rockets: <Ionicons name="rocket-outline" size={20} color="lightblue" />,
};
const stylesTailwind = {
  bottomNav:
    "absolute bottom-0 left-0 right-0 h-[74px] flex-row items-center justify-around border-t border-white/5 bg-[#1a1b29] px-6",
  navButton: "w-[74px] items-center justify-center",
  navIcon: "text-[23px] font-medium leading-7 text-[#878ca2]",
  navIconActive: "text-[#17d3ff]",
  navDot: "mt-1 h-1 w-1 rounded-full bg-[#17d3ff]",
  navDotGhost: "mt-1 h-1 w-1 rounded-full bg-transparent",
};
export default function BottomNav({
  activeKey = "home",
}: {
  activeKey?: BottomNavKey;
}) {
  return (
    <View className={stylesTailwind.bottomNav}>
      <NavButton label="⌂" active={activeKey === "home"} dataKey="Home" />
      <NavButton
        label="≡"
        active={activeKey === "launches"}
        dataKey="Launches"
      />
      <NavButton label="↗" active={activeKey === "rockets"} dataKey="Rockets" />
    </View>
  );
}
function NavButton({
  label,
  active = false,
  dataKey,
}: {
  label: string;
  active?: boolean;
  dataKey: string;
}) {
  return (
    <Link href={`/${dataKey}`} className={stylesTailwind.navButton}>
      {icons[dataKey.toLowerCase() as BottomNavKey] || (
        <Text
          className={`${stylesTailwind.navIcon} ${
            active ? stylesTailwind.navIconActive : ""
          }`}
        >
          {label}
        </Text>
      )}
      {active ? (
        <View className={stylesTailwind.navDot} />
      ) : (
        <View className={stylesTailwind.navDotGhost} />
      )}
    </Link>
  );
}
