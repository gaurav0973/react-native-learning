import "@/global.css";
import DateSelector from "@/src/components/DateSelector";
import FilterTabs from "@/src/components/FilterTabs";
import Header from "@/src/components/Header";
import TaskCard from "@/src/components/TaskCard";
import { FilterOptions, TASKS } from "@/src/data/tasks";
import { StatusBar } from "expo-status-bar";
import { useState } from "react";
import { FlatList, View } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";

export default function Index() {
  const insets = useSafeAreaInsets();
  const [activeFilter, setActiveFilter] = useState<FilterOptions>("All");

  const visibleTasks = TASKS.filter((task) => {
    if (activeFilter === "All") return true;
    if (activeFilter === "To do") return task.status === "To-do";
    if (activeFilter === "In Progress") return task.status === "In Progress";
    return task.status === "Done";
  });

  return (
    <View style={{ paddingTop: insets.top }} className="flex-1 bg-background">
      <StatusBar style="light" />
      <FlatList
        className="w-full pt-4"
        data={visibleTasks}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          <View className="px-4">
            <TaskCard task={item} />
          </View>
        )}
        ListHeaderComponent={
          <>
            <Header />
            <DateSelector />
            <FilterTabs selected={activeFilter} onSelect={setActiveFilter} />
            <View className="h-2" />
          </>
        }
        showsVerticalScrollIndicator={false}
      />
    </View>
  );
}
