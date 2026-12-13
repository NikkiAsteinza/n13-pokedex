import { initPokedex } from "./pokedexController.js"

const numberOfPokemonToShow = 150
const pokeApiUrl = "https://pokeapi.co/api/v2/pokemon"
const pokeApiHabitats = "https://pokeapi.co/api/v2/pokemon-habitat"

initPokedex(
  pokeApiUrl,
  numberOfPokemonToShow,
  pokeApiHabitats).catch(error => {
  console.error("Could not load the Pokédex", error);
  const message = document.createElement("p");
  message.setAttribute("role", "alert");
  message.textContent = "Could not load the Pokédex. ";
  const retry = document.createElement("button");
  retry.textContent = "Retry";
  retry.addEventListener("click", () => window.location.reload());
  message.append(retry);
  document.getElementById("pokedex").replaceChildren(message);
  document.getElementById("buttons").inert = true;
  document.getElementById("filter-button-mobile").disabled = true;
});
