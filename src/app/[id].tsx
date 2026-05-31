import { View, Text } from "react-native";
import { Link, useLocalSearchParams, Stack } from "expo-router";
export default function LaunchDetails() {
  const { id } = useLocalSearchParams();
  return (
    <View className="mt-10 px-5">
      <Stack.Screen
        options={{
          headerShown: true,
          title: "Launch details",
          headerStyle: { backgroundColor: "steelblue" },
          headerTitleStyle: { color: "#f5f7ff" },
        }}
      />
      <Text className="text-[20px] font-bold text-blue-500">
        Launch details
      </Text>
      <Text className="mt-2 text-[14px] text-gray-500">ID: {id}</Text>
      <Link href="/">
        <Text className="text-[16px] text-[#315fde]">Back to launches</Text>
      </Link>
    </View>
  );
}
