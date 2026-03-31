import { FILTER_OPTIONS, FilterOptions } from "@/src/data/tasks";
import { ScrollView, Text, TouchableOpacity, View } from "react-native";

type FilterTabProps = {
  selected: FilterOptions;
  onSelect: (filter: FilterOptions) => void;
};

export default function FilterTabs({ selected, onSelect }: FilterTabProps) {
  return (
    <ScrollView
      horizontal
      className="bg-background m-4 rounded-full px-2 py-1"
    >
      <View className="flex-row gap-2">
        {FILTER_OPTIONS.map((item) => {
          const isSelected = item === selected;
          return (
            <TouchableOpacity
              key={item}
              onPress={() => onSelect(item)}
              className={`px-4 py-2 rounded-full border ${
                isSelected
                  ? "bg-surfaceLight border-primary"
                  : "bg-surface border-border"
              }`}
            >
              <Text
                className={`text-sm font-medium ${
                  isSelected ? "text-textPrimary" : "text-textSecondary"
                }`}
              >
                {item}
              </Text>
            </TouchableOpacity>
          );
        })}
      </View>
    </ScrollView>
  );
}
