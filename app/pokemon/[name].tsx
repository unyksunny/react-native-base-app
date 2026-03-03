import { usePokemonStore } from "@/store/pokemonStore";
import { Pokemon } from "@/types/Pokemon";
import { router, Stack, useLocalSearchParams } from "expo-router";
import { useEffect, useState } from "react";
import { ActivityIndicator, Image, ScrollView, Text, View } from "react-native";

export default function PokemonDetail() {
  const { name } = useLocalSearchParams<{ name: string }>();

  const pokemonFromStore = usePokemonStore((s) =>
    name ? s.pokemonDetails[name] : null,
  );
  const setPokemonDetail = usePokemonStore((s) => s.setPokemonDetail);

  const [pokemon, setPokemon] = useState<Pokemon | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!name) {
      router.replace("/pokemon/not-found");
      return;
    }

    if (pokemonFromStore) {
      setPokemon(pokemonFromStore);
      setLoading(false);
      return;
    }

    fetchPokemon();
  }, [name]);

  async function fetchPokemon() {
    try {
      const res = await fetch(`https://pokeapi.co/api/v2/pokemon/${name}`);

      if (!res.ok) {
        router.replace("/pokemon/not-found");
        return;
      }

      const data = await res.json();

      setPokemon(data);
      setPokemonDetail(name!, data); // cache it
    } catch (e) {
      router.replace("/pokemon/not-found");
    } finally {
      setLoading(false);
    }
  }

  if (loading) {
    return (
      <View className="flex-1 justify-center items-center">
        <ActivityIndicator size="large" />
      </View>
    );
  }

  if (!pokemon) return null;

  return (
    <>
      <Stack.Screen options={{ title: pokemon.name }} />

        <ScrollView contentContainerStyle={{ padding: 16, gap: 16 }}>
          <Image
            source={{
              uri:
                pokemon.sprites.other?.["official-artwork"]?.front_default ??
                pokemon.sprites.front_default,
            }}
            style={{ width: 220, height: 220, alignSelf: "center" }}
            resizeMode="contain"
          />

          <Text className="text-3xl font-bold capitalize text-center">
            {pokemon.name}
          </Text>

          <Text className="text-center text-gray-500">#{pokemon.id}</Text>

          <View>
            <Text className="text-xl font-semibold mb-2">Types</Text>
            <View className="flex-row gap-2">
              {pokemon.types.map((t) => (
                <View
                  key={t.type.name}
                  className="px-3 py-1 bg-gray-200 rounded-full"
                >
                  <Text className="capitalize">{t.type.name}</Text>
                </View>
              ))}
            </View>
          </View>

          <View>
            <Text className="text-xl font-semibold mb-2">Info</Text>
            <Text>Height: {pokemon.height}</Text>
            <Text>Weight: {pokemon.weight}</Text>
            <Text>Base Experience: {pokemon.base_experience}</Text>
          </View>

          <View>
            <Text className="text-xl font-semibold mb-2">Abilities</Text>
            {pokemon.abilities.map((a) => (
              <Text key={a.ability.name} className="capitalize">
                • {a.ability.name}
              </Text>
            ))}
          </View>

          <View>
            <Text className="text-xl font-semibold mb-2">Stats</Text>
            {pokemon.stats.map((s) => (
              <Text key={s.stat.name} className="capitalize">
                {s.stat.name}: {s.base_stat}
              </Text>
            ))}
          </View>
        </ScrollView>
    </>
  );
}
