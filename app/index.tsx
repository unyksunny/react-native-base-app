import { usePokemonStore } from "@/store/pokemonStore";
import { router } from "expo-router";
import { useEffect } from "react";
import {
  ActivityIndicator,
  Image,
  ImageBackground,
  View
} from "react-native";

export default function Index() {
  const { appendPokemons, incrementOffset } = usePokemonStore();

  useEffect(() => {
    let isMounted = true;

    async function fetchInitialData() {
      const response = await fetch(
        `https://pokeapi.co/api/v2/pokemon?limit=10&offset=0`,
      );
      const data = await response.json();

      const detailed = await Promise.all(
        data.results.map(async (pokemon: any) => {
          const res = await fetch(pokemon.url);
          const details = await res.json();

          return {
            id: details.id,
            name: details.name,
            image: details.sprites.front_default,
            sprites: details.sprites,
            types: details.types,
          };
        }),
      );

      appendPokemons(detailed);
      incrementOffset();
    }

    async function init() {
      try {
        await Promise.all([
          fetchInitialData(), // API
          new Promise((res) => setTimeout(res, 5000)), // minimum splash time
        ]);
      } catch (e) {
        console.log(e);
      } finally {
        if (isMounted) {
          router.replace("/home");
        }
      }
    }

    init();

    return () => {
      isMounted = false;
    };
  }, []);

  return (
    <ImageBackground
      source={require("../assets/images/splash.jpg")}
      resizeMode="cover"
      style={{
        flex: 1,
        justifyContent: "center",
        alignItems: "center",
      }}
    >
      <View className="flex-1 justify-center items-center">
        <Image
          source={require("../assets/images/Pokedex_logo.png")}
          className="w-56 h-24"
          resizeMode="contain"
        />
        <ActivityIndicator size="large" color="#ffffff" className="mt-6" />
      </View>
    </ImageBackground>
  );
}
