import  {initController} from "./filtersController.js";

export async function createFilterArea(parentContainer)
{
    const filtersContainer = document.createElement("div")
    filtersContainer.setAttribute("id", "searchBox");
    
    const filterAreaTitle = document.createElement("h3")
    filterAreaTitle.classList.add("filters-header");
    filterAreaTitle.innerText ="Filters"
    
    parentContainer.append(filterAreaTitle)
    
    createFilterById(filtersContainer, "filter-id","Number");
    createFilterById(filtersContainer, "filter-name","Name");
    
    const typesDropdown = createDropdownFilterById(filtersContainer, "type-filter","Type");
    const habitatDropdown = createDropdownFilterById(filtersContainer, "habitat-filter","Habitat");

    const clearFilterButton = document.createElement("button");
    clearFilterButton.setAttribute("id", "clear-filter");
    clearFilterButton.classList.add("poke-button");
    clearFilterButton.classList.add("filter-button");
    clearFilterButton.classList.add("hidden");
    clearFilterButton.innerHTML ="Clear";

    const applyFilterButton = document.createElement("button")
    applyFilterButton.setAttribute("id", "apply-filter")
    applyFilterButton.classList.add("poke-button")
    applyFilterButton.classList.add("filter-button")
    applyFilterButton.innerHTML ="Apply"
   

    parentContainer.append(filtersContainer)
    parentContainer.append(clearFilterButton, applyFilterButton)

    await Promise.all([
        populateDropdown("type", typesDropdown),
        populateDropdown("pokemon-habitat", habitatDropdown)
    ])
    initController()
    return "searchBox"
}

function createFilterById(searchBox, filterId,title) {

    const filterContainer = document.createElement("div")
    filterContainer.classList.add("filterContainer")

    const idTextInput = document.createElement("input");
    idTextInput.setAttribute("id", filterId);
    idTextInput.setAttribute("type", "text");
    idTextInput.classList.add("filter-input");
    idTextInput.classList.add("hidden");

    const idFilterTitle = document.createElement("h2")
    idFilterTitle.innerText = title
    idFilterTitle.classList.add("filterTitle");
    filterContainer.append(idFilterTitle)

    const filterSwitch = createFilterSwitch(filterId);
    filterContainer.append(filterSwitch)
    searchBox.append(filterContainer,idTextInput)
}

function createFilterSwitch(filterId) {
    const switchID = "switch" + filterId;
    const filterSwitch = document.createElement("label");
    filterSwitch.classList.add("switch");
    const filterSwitchInput = document.createElement("input");
    filterSwitchInput.setAttribute("type", "checkbox");
    filterSwitchInput.setAttribute("id", switchID);
    filterSwitchInput.classList.add("switch-input")
    const span = document.createElement("span");
    span.classList.add("slider");
    span.classList.add("round");

    filterSwitch.append(filterSwitchInput);
    filterSwitch.append(span);
    return filterSwitch;
}

function createDropdownFilterById(searchBox, filterId,title) {

    const filterContainer = document.createElement("div")
    filterContainer.classList.add("filterContainer")

    let dropdown = document.createElement("select");
    dropdown.setAttribute("id", filterId);
    dropdown.classList.add("filter-input");
    dropdown.classList.add("hidden");

    const idFilterTitle = document.createElement("h2")
    idFilterTitle.innerText = title
    idFilterTitle.classList.add("filterTitle")
    filterContainer.append(idFilterTitle)

    const filterSwitch = createFilterSwitch(filterId);
    filterContainer.append(filterSwitch)

    searchBox.append(filterContainer,dropdown)
    return dropdown
}

async function populateDropdown(resource, dropdown) {
    let url = `https://pokeapi.co/api/v2/${resource}`;
    while (url) {
        const response = await fetch(url);
        if (!response.ok) throw new Error(`HTTP ${response.status} for ${url}`);
        const { results, next } = await response.json();
        for (const { name } of results) {
            dropdown.add(new Option(name, name));
        }
        url = next;
    }
}
