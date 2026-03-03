import { Text, View } from "react-native";

export default function Index() {
  return (
    <View
      style={{
        flex: 1,
        justifyContent: "center",
        alignItems: "center",
      }}
    >
      <Text className="text-4xl text-bold text-red-800">
        Edit app/index.tsx to edit this screen.
      </Text>
    </View>
  );
}
