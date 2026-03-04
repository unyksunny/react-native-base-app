import { colorsByType, Pokemon, withOpacity } from "@/types/Pokemon";
import { router } from "expo-router";
import { Image, Pressable, Text, View } from "react-native";

type PokemonCardProps = {
  data: Pokemon;
};

export const PokemonCard = ({ data }: PokemonCardProps) => {
  return (
    <Pressable
      onPress={() => router.push(`/pokemon/${data.name}`)}
      className="flex-1"
    >
      <View
        key={data.name}
        style={{
          backgroundColor: withOpacity(
            colorsByType[data.types[0].type.name] ?? "#ccc",
            0.4, // 40% opacity
          ),
        }}
        className="p-4 rounded-lg"
      >
        <Text className="text-xl font-bold capitalize text-center">
          {data.name}
        </Text>
        <Text className="capitalize text-center">
          {data.types[0].type.name}
        </Text>

        <View className="flex gap-4 flex-row">
          <View style={{ height: 160, width: "100%" }}>
            <Image
              source={{ uri: data.sprites.front_default }}
              style={{ width: "100%", height: "100%" }}
              resizeMode="contain"
            />
          </View>
        </View>
      </View>
    </Pressable>
  );
};
