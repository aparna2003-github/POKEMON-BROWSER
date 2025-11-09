import React from "react";

const PokemonCard = ({ name, onSelect }) => {
  return (
    <div className="pokemon-card">
      <p className="pokemon-name">{name.toUpperCase()}</p>
      <button onClick={onSelect} className="view-btn">
        View Details
      </button>
    </div>
  );
};

export default PokemonCard;
