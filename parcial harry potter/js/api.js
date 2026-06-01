export async function getCharacters() {
    try {
        const response = await fetch('../data/data.json');

        if (!response.ok) {
            throw new Error("No se pudo cargar el JSON");
        }

        const data = await response.json();
        return data;

    } catch (error) {
        console.error(error);
        return [];
    }
}