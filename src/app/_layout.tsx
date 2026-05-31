import { View } from "react-native";
import { Stack } from "expo-router";
import BottomNav from "../components/BottomNav";
export default function Layout() {
  return (
    <View className="flex-1 bg-[#07080d] px-4">
      <Stack
        screenOptions={{
          headerShown: false,
        }}
      />
      <BottomNav activeKey="home" />
    </View>
  );
}
