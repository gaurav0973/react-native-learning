import "@/global.css"
import { Text, View } from "react-native";
import { StatusBar } from "expo-status-bar";
import { useSafeAreaInsets } from "react-native-safe-area-context";

export default function Index() {
  const insets = useSafeAreaInsets()
  return (
    <View style={{paddingTop: insets.top}} className="flex-1 bg-background items-center justify-center">
      <StatusBar style="light" />
      <Text className="text-textPrimary text-2xl">
        Kya hal hai sabhi ke? Sab badhiya ?
      </Text>
    </View>
  );
}