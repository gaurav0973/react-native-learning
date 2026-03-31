import Colors from "@/src/theme/colors";
import { Ionicons } from "@expo/vector-icons";
import { Text, TouchableOpacity, View } from "react-native";

export default function Header() {
  return (
    <View className="px-4 pt-3 pb-2 bg-background">
      <View className="flex-row items-center">

        {/* left */}
        <View className="w-10">
          <TouchableOpacity className="w-9 h-9 rounded-full border border-border items-center justify-center">
            <Ionicons
              name="chevron-back"
              size={18}
              color={Colors.textSecondary}
            />
          </TouchableOpacity>
        </View>

        {/* center */}
        <View className="flex-1 items-center">
          <Text className="text-textPrimary text-lg font-semibold">
            Today&apos;s Tasks
          </Text>
        </View>

        {/* right */}
        <View className="w-10 items-end">
          <TouchableOpacity className="w-9 h-9 rounded-full border border-border items-center justify-center">
            <Ionicons
              name="notifications-outline"
              size={18}
              color={Colors.textSecondary}
            />
          </TouchableOpacity>
        </View>
      </View>
    </View>
  );
}
