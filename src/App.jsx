import React, { useState, useEffect } from "react";
import PokemonList from "./components/PokemonList";
import PokemonDetails from "./components/PokemonDetails";
import Pagination from "./components/Pagination";
import "./index.css";

const App = () => {
  const [pokemonList, setPokemonList] = useState([]);
  const [selectedPokemon, setSelectedPokemon] = useState(null);
  const [loading, setLoading] = useState(false);
  const [currentPage, setCurrentPage] = useState(0);
  const limit = 20;

  useEffect(() => {
    const fetchPokemonList = async () => {
      setLoading(true);
      try {
        const offset = currentPage * limit;
        const response = await fetch(
          `https://pokeapi.co/api/v2/pokemon?limit=${limit}&offset=${offset}`
        );
        const data = await response.json();
        setPokemonList(data.results);
      } catch (error) {
        console.error("Error fetching Pokémon list:", error);
      }
      setLoading(false);
    };
    fetchPokemonList();
  }, [currentPage]);

  const fetchPokemonDetails = async (name) => {
    setLoading(true);
    try {
      const res = await fetch(`https://pokeapi.co/api/v2/pokemon/${name}`);
      const data = await res.json();
      setSelectedPokemon(data);
    } catch (err) {
      console.error("Error fetching Pokémon details:", err);
    }
    setLoading(false);
  };

  return (
    <div className="app-container">
      <h1 className="title">Pokemon Browser</h1>
      {loading && <p className="loading">Loading...</p>}
      <PokemonList pokemons={pokemonList} onSelect={fetchPokemonDetails} />
      <Pagination currentPage={currentPage} setCurrentPage={setCurrentPage}/>
      {selectedPokemon && <PokemonDetails pokemon={selectedPokemon} />}
    </div>
  );
};

export default App;
