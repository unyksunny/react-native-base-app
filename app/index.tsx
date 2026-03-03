import { usePokemonStore } from "@/store/pokemonStore";
import { Asset } from "expo-asset";
import { router } from "expo-router";
import { useEffect } from "react";
import { ActivityIndicator, Image, ImageBackground, View } from "react-native";

export default function Index() {
  const { appendPokemons, incrementOffset } = usePokemonStore();

  useEffect(() => {
    let isMounted = true;

    async function init() {
      try {
        await Promise.all([
          // preload images
          Asset.loadAsync([
            require("../assets/images/splash.jpg"),
            require("../assets/images/Pokédex_logo.png"),
          ]),

          // fetch first page
          (async () => {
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
          })(),

          // enforce minimum 5 seconds splash
          new Promise((resolve) => setTimeout(resolve, 5000)),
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
      className="flex-1"
      imageStyle={{ alignSelf: "center", height: "100%", width: "100%" }}
    >
      <View className="flex-1 bg-black/40 justify-center items-center">
        <Image
          source={require("../assets/images/Pokédex_logo.png")}
          className="w-64 h-24"
          resizeMode="contain"
        />
        <ActivityIndicator size="large" color="#ffffff" className="mt-6" />
      </View>
    </ImageBackground>
  );
}
