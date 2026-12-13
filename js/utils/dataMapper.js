export async function getPokeDataFromFetch(pokeApiUrl, numberOfPokemonToShow) {
  const getPokemonResult = await getBuiltPokemonData(
    pokeApiUrl, numberOfPokemonToShow);

  return getPokemonResult.map((result) => ({
    name: result.name,
    number: result.id,
    ...mapStats(result.stats),
    image: result.sprites.other?.dream_world?.front_default || result.sprites.front_default,
    baseExperience: result.base_experience,
    types: result.types,
    abilities: result.abilities,
    stats: result.stats,
    forms: result.forms,
    height: result.height,
    weight: result.weight,
    moves: result.moves,
    species: result.species,
    order: result.order,
  }));
}

function mapStats(stats) {
  const values = Object.fromEntries(stats.map(({ stat, base_stat }) => [stat.name, base_stat]));
  return {
    hp: values.hp,
    speed: values.speed,
    attack: values.attack,
    defense: values.defense,
    specialAttack: values["special-attack"],
    specialDefense: values["special-defense"],
  };
}

async function fetchJson(url) {
  const response = await fetch(url);
  if (!response.ok) throw new Error(`HTTP ${response.status} for ${url}`);
  return response.json();
}

// Keep the catalogue in ID order even when requests finish out of order.
async function getBuiltPokemonData(url, count) {
  const results = [];
  const batchSize = 6;
  for (let start = 1; start <= count; start += batchSize) {
    const size = Math.min(batchSize, count - start + 1);
    const batch = Array.from({ length: size }, (_, i) => fetchJson(`${url}/${start + i}`));
    results.push(...await Promise.all(batch));
  }
  return results;
}

export async function getHabitatDataFromFetch(url) {
  const { results } = await fetchJson(url);
  return Promise.all(results.map(async ({ url }) => {
    const { id, name, pokemon_species } = await fetchJson(url);
    return { id, name, species: pokemon_species };
  }));
}
