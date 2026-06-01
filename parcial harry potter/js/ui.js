export function renderCharacters(characters){
    const container = document.getElementById("cards");

    container.innerHTML = "";

    characters.forEach(character => {
        container.innerHTML += `
        <div class="card">
            <img src="${character.image}" alt="${character.name}">
            <h2>${character.name}</h2>
            <span class="house">${character.house}</span>
            <p>${character.ability}</p>
            <button>Detalles</button>
            <button>Editar</button>
        </div>
        `;
    });
}