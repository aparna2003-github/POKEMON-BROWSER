import React from "react";
import PokemonCard from "./PokemonCard";

const PokemonList = ({ pokemons, onSelect }) => {
  return (
    <div className="pokemon-list">
      {pokemons.map((poke) => (
        <PokemonCard key={poke.name} name={poke.name} onSelect={() => onSelect(poke.name)}/>
      ))}
    </div>
  );
};

export default PokemonList;
