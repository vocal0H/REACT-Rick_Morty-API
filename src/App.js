// src/App.js

import React from "react";
import CharacterListView from "./views/CharacterListView";
import "./App.css";

function App() {
  return (
    <div className="App">
      <h1>Rick & Morty – Liste des personnages</h1>
      <CharacterListView />
    </div>
  );
}

export default App;
