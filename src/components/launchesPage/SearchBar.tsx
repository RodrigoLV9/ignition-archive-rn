import { Text, TextInput, View } from "react-native";

const stylesTailwind = {
  wrapper:
    "mb-4 flex-row items-center rounded-[18px] border border-white/10 bg-[#1a1c2c] px-4 py-[14px]",
  icon: "mr-3 text-[17px] text-[#6f7590]",
  input: "flex-1 text-[15px] text-[#eef1ff]",
};

type SearchBarProps = {
  value: string;
  onChangeText: (value: string) => void;
};

export default function SearchBar({ value, onChangeText }: SearchBarProps) {
  return (
    <View className={stylesTailwind.wrapper}>
      <Text className={stylesTailwind.icon}>⌕</Text>
      <TextInput
        value={value}
        onChangeText={onChangeText}
        placeholder="Search missions..."
        placeholderTextColor="#70758a"
        className={stylesTailwind.input}
        autoCapitalize="none"
        autoCorrect={false}
      />
    </View>
  );
}
