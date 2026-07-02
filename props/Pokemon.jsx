import { useContext, useEffect, useState } from "react";
import { PokeContext } from "../context/Datacontext";

function Pokemon() {
  const { Pokemon } = useContext(PokeContext);

  const [pokemon, setPokemon] = useState(null);
  const [showFirstImage, setShowFirstImage] = useState(true);

  useEffect(() => {
    async function getPokemon() {
      if (!Pokemon) return;

      const response = await fetch(
        `https://pokeapi.co/api/v2/pokemon/${Pokemon}`
      );

      const data = await response.json();

      setPokemon({
        name: data.name,
        img1: data.sprites.other.home.front_default,
        img2: data.sprites.other.home.front_shiny,
        types: data.types.map((item) => item.type.name),
      });
    }

    getPokemon();
  }, [Pokemon]);

  if (!pokemon) {
    return (
      <h1 className="text-center mt-10 text-xl font-bold">
        Loading...
      </h1>
    );
  }

  return (
    <section className="h-[100%] flex items-center justify-center bg-gray-100">
      <article className="w-80 rounded-xl bg-white shadow-lg p-6 text-center">

        {/* IMAGE TOGGLE */}
        <img
          src={showFirstImage ? pokemon.img1 : pokemon.img2}
          alt={pokemon.name}
        />

        <h2 className="text-2xl font-bold mt-4">{pokemon.name}</h2>

        {/* TYPES */}
        <ul className="flex justify-center gap-4 flex-wrap mt-3">
          {pokemon.types.map((type) => (
            <li
              key={type}
              className="text-black  px-3 py-1 rounded-full text-lg block"
            >
              {type}
            </li>
          ))}
        </ul>

        {/* BUTTONS */}
        <footer className="flex justify-center gap-4 mt-6">
          <button
            onClick={() => setShowFirstImage(true)}
            className={`px-4 py-2 rounded-md text-white ${
              showFirstImage ? "bg-blue-600" : "bg-gray-400"
            }`}
          >
            Normal
          </button>

          <button
            onClick={() => setShowFirstImage(false)}
            className={`px-4 py-2 rounded-md text-white ${
              !showFirstImage ? "bg-blue-600" : "bg-gray-400"
            }`}
          >
            shiny
          </button>
        </footer>
      </article>
    </section>
  );
}

export default Pokemon;