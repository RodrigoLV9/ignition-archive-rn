import { StatusBar } from "expo-status-bar";
import { View } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import Home from "./src/screens/Home";

const stylesTailwind = {
  container: "flex-1 bg-[#07080d]",
};

export default function Main() {
  const insets = useSafeAreaInsets();

  return (
    <View
      className={stylesTailwind.container}
      style={{ paddingTop: insets.top, paddingBottom: insets.bottom }}
    >
      <StatusBar style="light" />
      <Home />
    </View>
  );
}
