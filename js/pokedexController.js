import  {createFilterArea} from "./pages/filtersPage/filters/filtersCreator.js";
import { getPokeDataFromFetch,getHabitatDataFromFetch } from "./utils/dataMapper.js";

import FilterPage from "./pages/filtersPage.js";
import DetailPage from "./pages/detailsPage.js";

const SCREEN_CONTAINER_ID = document.getElementById("screen-container") // screenContainer
const SIDEBAR_ID = document.getElementById("buttons")
const BACK_BUTTON = document.getElementById("back-button-mobile")
const FILTER_BUTTON = document.getElementById("filter-button-mobile")
const PAGE_POKEDETAIL_CONTAINER_ID = "screen-detail-container" // details
const PAGE_POKEDEX_CONTAINER_ID = "pokedex" // allpokemonContainer
const body = document.getElementById("full-body");
const pokemonById = new Map()
const detailPage = new DetailPage(1, "Poke Details", PAGE_POKEDETAIL_CONTAINER_ID, "")
let filtersPage

BACK_BUTTON.addEventListener("click", () => {
    if (!filtersPage) return
    detailPage.hidePage()
    filtersPage.showPage()
    body.classList.remove("full-pokedex")
    SIDEBAR_ID.classList.remove("hidden")
    BACK_BUTTON.classList.add("hidden")
})

FILTER_BUTTON.addEventListener("click",()=>{
    const actualState = SIDEBAR_ID.style.display
    SIDEBAR_ID.style.display =actualState === "block" ? "none":"block"
})

export async function initPokedex(pokeApiUrl,numberOfPokemonToShow,pokeApiHabitats){
    SIDEBAR_ID.inert = true
    const filtersContainer = await createFilterArea(SIDEBAR_ID)
    filtersPage = new FilterPage(0, "Pokedex", PAGE_POKEDEX_CONTAINER_ID, filtersContainer)
    const pokemon = await getPokeDataFromFetch(pokeApiUrl, numberOfPokemonToShow)
    const habitats = await getHabitatDataFromFetch(pokeApiHabitats)
    for (const entry of pokemon) pokemonById.set(entry.number, entry)
    await filtersPage.init(pokemon, habitats)
    restoreBackground()
    SIDEBAR_ID.inert = false
}

export function restoreBackground(){
    SCREEN_CONTAINER_ID.style.backgroundImage = "url('resources/background-4.gif')";
}
export function setNotFound(){
    SCREEN_CONTAINER_ID.style.backgroundImage = "url('resources/404-armadilllo.gif')";
}

export function goToDetailsPage(pokeNumber){

    const pokemon = pokemonById.get(Number(pokeNumber))
    if (!pokemon) return
    detailPage.fillPokeDetails(pokemon)
    body.classList.add("full-pokedex")
    SIDEBAR_ID.classList.add("hidden")
    BACK_BUTTON.classList.remove("hidden")
    filtersPage.hidePage()
    detailPage.showPage()
}
