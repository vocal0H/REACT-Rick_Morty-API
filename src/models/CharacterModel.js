// src/models/CharacterModel.js

export default class CharacterModel {
  constructor({ id, name, status, species, gender, origin, location, image }) {
    this.id = id;
    this.name = name;
    this.status = status;
    this.species = species;
    this.gender = gender;
    this.origin = origin;       // { name, url }
    this.location = location;   // { name, url }
    this.image = image;
  }
}
