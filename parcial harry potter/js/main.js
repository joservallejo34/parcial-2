import { getCharacters } from './api.js';
import { filterCharacters, sortCharacters } from './logic.js';
import { renderCharacters } from './ui.js';

let characters = [];

async function init() {
    try {
        characters = await getCharacters();

        console.log("Datos cargados:", characters);

        if (!characters || characters.length === 0) {
            console.error("No hay personajes en data.json");
            return;
        }

        const searchInput = document.getElementById("search");
        const houseFilter = document.getElementById("houseFilter");
        const sortOrder = document.getElementById("sortOrder");

        function updateView() {
            let filtered = filterCharacters(
                characters,
                searchInput.value,
                houseFilter.value
            );

            filtered = sortCharacters(
                filtered,
                sortOrder.value
            );

            renderCharacters(filtered);
        }

        updateView();

        searchInput.addEventListener("input", updateView);
        houseFilter.addEventListener("change", updateView);
        sortOrder.addEventListener("change", updateView);

    } catch (error) {
        console.error("Error cargando personajes:", error);
    }
}

init();