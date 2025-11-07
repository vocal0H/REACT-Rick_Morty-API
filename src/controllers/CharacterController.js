// src/controllers/CharacterController.js

import CharacterModel from "../models/CharacterModel";

const BASE_URL = "https://rickandmortyapi.com/api/character";

export default class CharacterController {
  static async fetchCharacters(page = 1) {
    try {
      const response = await fetch(`${BASE_URL}/?page=${page}`);
      if (!response.ok) {
        throw new Error(`Erreur réseau: ${response.status} ${response.statusText}`);
      }
      const json = await response.json();
      const results = json.results || []; // l’API renvoie { info, results } pour une liste.

      // L'API retourne déjà ~20 items par page, on garde slice au cas où.
      const characters = results.slice(0, 20).map(charData => new CharacterModel({
        id: charData.id,
        name: charData.name,
        status: charData.status,
        species: charData.species,
        gender: charData.gender,
        origin: charData.origin,
        location: charData.location,
        image: charData.image
      }));

      return characters;
    } catch (error) {
      console.error("Erreur fetchCharacters:", error);
      return [];
    }
  }
}
