// src/views/CharacterCardView.js

import React from "react";
import "./CharacterCardView.css";  // on créera un peu de style

export default function CharacterCardView({ character }) {
  return (
    <div className="character-card">
      <img src={character.image} alt={character.name} className="character-image" />
      <div className="character-info">
        <h3>{character.name}</h3>
        <p><strong>Status:</strong> {character.status}</p>
        <p><strong>Espèce:</strong> {character.species}</p>
        <p><strong>Genre:</strong> {character.gender}</p>
        <p><strong>Origine:</strong> {character.origin.name}</p>
        <p><strong>Dernière localisation:</strong> {character.location.name}</p>
      </div>
    </div>
  );
}
