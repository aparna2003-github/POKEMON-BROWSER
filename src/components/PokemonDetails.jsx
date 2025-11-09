import React from 'react'


function PokemonDetails({pokemon}) {
  return (
    <div className='pokemon-details'>
        <h2>{PokemonDetails.name.toUpperCase()}</h2>
        <img src={pokemon.sprites.front_default} alt={pokemon.name} className='pokemon-img'/>
        <p>ID : {pokemon.id}</p>
        <p>Name : {pokemon.name.toUpperCase()}</p>
        <p>Abilities : {pokemon.abilities.map(a => a.ability.name).join(", ")}</p>
    </div>
  )
}

export default PokemonDetails;