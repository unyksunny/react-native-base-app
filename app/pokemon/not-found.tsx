import { Stack, router } from "expo-router";
import { Pressable, Text, View } from "react-native";

export default function PokemonNotFound() {
  return (
    <>
      <Stack.Screen options={{ title: "Not Found" }} />

      <View className="flex-1 justify-center items-center gap-4 p-6">
        <Text className="text-2xl font-bold">Pokémon Not Found</Text>

        <Text className="text-gray-500 text-center">
          The requested Pokémon does not exist.
        </Text>

        <Pressable
          onPress={() => router.replace("/")}
          className="px-6 py-3 bg-black rounded-lg"
        >
          <Text className="text-white font-semibold">Go Home</Text>
        </Pressable>
      </View>
    </>
  );
}
