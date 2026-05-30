import { StatusBar } from "expo-status-bar";
import { View } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import Launches from "./src/app/Launches";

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
      <Launches />
    </View>
  );
}
