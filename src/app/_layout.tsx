import { View, Text } from "react-native";
import { Slot } from "expo-router";
import BottomNav from "../components/BottomNav";
export default function Layout() {
  return (
    <View className="flex-1 bg-[#07080d] px-4">
      <Text className="mt-4 text-[17px] font-bold text-[#f5f7ff]">
        Ignition Archive
      </Text>
      <Slot />
      <BottomNav activeKey="home" />
    </View>
  );
}
