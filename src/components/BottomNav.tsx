import { View } from "react-native";
import { Link } from "expo-router";
import AntDesign from "@expo/vector-icons/AntDesign";
import MaterialIcons from "@expo/vector-icons/MaterialIcons";
import Ionicons from "@expo/vector-icons/Ionicons";
type BottomNavKey = "home" | "launches" | "rockets";
const stylesTailwind = {
  bottomNav:
    "absolute bottom-0 left-0 right-0 h-[74px] flex-row items-center justify-around border-t border-white/5 bg-[#1a1b29] px-6",
  navButton: "w-[74px] items-center justify-center gap-1",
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
      <NavButton active={activeKey === "home"} dataKey="Home" />
      <NavButton active={activeKey === "launches"} dataKey="Launches" />
      <NavButton active={activeKey === "rockets"} dataKey="Rockets" />
    </View>
  );
}
function NavButton({
  active = false,
  dataKey,
}: {
  active?: boolean;
  dataKey: string;
}) {
  const iconColor = active ? "#17d3ff" : "#878ca2";

  return (
    <Link href={`/${dataKey}`} className={stylesTailwind.navButton}>
      {dataKey === "Home" ? (
        <AntDesign name="home" size={20} color={iconColor} />
      ) : dataKey === "Launches" ? (
        <MaterialIcons name="timeline" size={20} color={iconColor} />
      ) : (
        <Ionicons name="rocket-outline" size={20} color={iconColor} />
      )}
      {active ? (
        <View className={stylesTailwind.navDot} />
      ) : (
        <View className={stylesTailwind.navDotGhost} />
      )}
    </Link>
  );
}
