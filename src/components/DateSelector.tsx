import { useState } from "react";
import { ScrollView, Text, TouchableOpacity } from "react-native";

type DateItem = {
  month: string;
  day: number;
  weekday: string;
  key: string;
};

const generateDates = (): DateItem[] => {
  const base = new Date(2026, 2, 31);
  return Array.from({ length: 30}).map((_, index) => {
    const date = new Date(base);
    date.setDate(base.getDate() + index);
    return {
      month: date.toLocaleString("default", { month: "short" }),
      day: date.getDate(),
      weekday: date.toLocaleString("default", { weekday: "short" }),
      key: date.toISOString(),
    };
  });
};

const DATES = generateDates();
const DEFAULT_SELECTED_DATE_KEY = DATES[1].key;

export default function DateSelector() {
  const [selectedDate, setSelectedDate] = useState(DEFAULT_SELECTED_DATE_KEY);

  return (
    <ScrollView
      horizontal
      className="px-4 py-2 bg-background"
    >
      {DATES.map((item) => {
        const isSelected = item.key === selectedDate;
        return (
          <TouchableOpacity
            key={item.key}
            className={`w-20 px-3 py-2 mr-2 rounded-xl border ${
              isSelected
                ? "bg-surfaceLight border-primary"
                : "bg-surface border-border"
            }`}
            onPress={() => setSelectedDate(item.key)}
          >
            <Text
              className={`text-center text-xs ${isSelected ? "text-textPrimary" : "text-textSecondary"}`}
            >
              {item.month}
            </Text>
            <Text
              className={`text-center text-lg font-semibold ${isSelected ? "text-textPrimary" : "text-textSecondary"}`}
            >
              {item.day}
            </Text>
            <Text
              className={`text-center text-xs ${isSelected ? "text-primary" : "text-textSecondary"}`}
            >
              {item.weekday}
            </Text>
          </TouchableOpacity>
        );
      })}
    </ScrollView>
  );
}
