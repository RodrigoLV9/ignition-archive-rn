import { Pressable, ScrollView, Text } from "react-native";

export type LaunchFilter = {
  key: string;
  label: string;
};

const stylesTailwind = {
  row: "mb-5",
  content: "pr-3",
  chip: "mr-2.5 rounded-full border px-4 py-2.5",
  chipActive: "border-[#17d3ff] bg-[#17d3ff]",
  chipInactive: "border-white/10 bg-[#1a1c2c]",
  label: "text-[13px] font-semibold",
  labelActive: "text-[#031a22]",
  labelInactive: "text-[#b5bbd0]",
};

type FilterChipsProps = {
  filters: LaunchFilter[];
  activeFilter: string;
  onChange: (filterKey: string) => void;
};

export default function FilterChips({
  filters,
  activeFilter,
  onChange,
}: FilterChipsProps) {
  return (
    <ScrollView
      horizontal
      showsHorizontalScrollIndicator={false}
      className={stylesTailwind.row}
      contentContainerClassName={stylesTailwind.content}
    >
      {filters.map((filter) => {
        const isActive = filter.key === activeFilter;

        return (
          <Pressable
            key={filter.key}
            onPress={() => onChange(filter.key)}
            className={`${stylesTailwind.chip} ${isActive ? stylesTailwind.chipActive : stylesTailwind.chipInactive}`}
          >
            <Text
              className={`${stylesTailwind.label} ${isActive ? stylesTailwind.labelActive : stylesTailwind.labelInactive}`}
            >
              {filter.label}
            </Text>
          </Pressable>
        );
      })}
    </ScrollView>
  );
}
