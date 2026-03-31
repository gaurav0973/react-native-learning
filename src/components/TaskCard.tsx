import { Task } from "@/src/data/tasks";
import Colors from "@/src/theme/colors";
import { Ionicons } from "@expo/vector-icons";
import { Text, View } from "react-native";

type TaskCardProps = {
  task: Task;
};
const STATUS_COLORS = {
  "Done": Colors.statusDone,
  "In Progress": Colors.statusInProgress,
  "To-do": Colors.statusTodo,
};

export default function TaskCard({ task }: TaskCardProps) {
  const statusColor = STATUS_COLORS[task.status];
  return (
    <View className="bg-surface rounded-xl p-4 mb-3 border border-border">
      <Text className="text-xs text-textSecondary mb-1 tracking-wide uppercase">
        {task.category}
      </Text>
      <Text className="text-textPrimary text-base font-semibold mb-4">
        {task.title}
      </Text>

      <View className="flex-row items-center justify-between">
        {/* TIME */}
        <View className="flex-row items-center gap-1">
          <Ionicons
            name="time-outline"
            size={16}
            color={Colors.textSecondary}
          />
          <Text className="text-textSecondary text-xs">{task.time}</Text>
        </View>

        {/* STATUS */}
        <View className="flex-row items-center gap-1">
          <Ionicons name="ellipse" size={9} color={statusColor} />
          <Text className="text-xs" style={{ color: statusColor }}>
            {task.status}
          </Text>
        </View>
      </View>
    </View>
  );
}
