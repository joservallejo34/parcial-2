export function filterCharacters(characters, search, house) {
    return characters.filter(character =>
        character.name.toLowerCase().includes(search.toLowerCase()) &&
        (house === '' || character.house === house)
    );
}

export function sortCharacters(characters, order = 'asc') {
    return [...characters].sort((a, b) => {
        if (order === 'asc') {
            return a.name.localeCompare(b.name);
        }
        return b.name.localeCompare(a.name);
    });
}