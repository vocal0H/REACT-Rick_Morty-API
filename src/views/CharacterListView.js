// src/views/CharacterListView.js

import React, { useEffect, useState } from "react";
import CharacterController from "../controllers/CharacterController";
import CharacterCardView from "./CharacterCardView";
import "./CharacterListView.css";

export default function CharacterListView() {
  const [characters, setCharacters] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function load() {
      setLoading(true);
      const chars = await CharacterController.fetchCharacters(1);
      setCharacters(chars);
      setLoading(false);
    }
    load();
  }, []);

  if (loading) {
    return <p>Chargement des personnages…</p>;
  }

  return (
    <div className="character-list">
      {characters.map(char => (
        <CharacterCardView key={char.id} character={char} />
      ))}
    </div>
  );
}
