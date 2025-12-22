// PARTIE DES AUTRES GENRES EN MENU DEROULANT
async function selectAllGender() {
    // Récupération de la balise "select"
    let selectElement = document.getElementById("genre")

    //Création de la balise option 
    let option = document.createElement("option")
    option.value = "choix"
    option.textContent = "Votre choix"

    //Ajout de la balise "option" au select
    selectElement.appendChild(option)

    //Initialisation de "i" servant à itérer sur les différent "li"
    let i = 0

    // Boucle parcourant les 5 pages des genres
    for (let page = 1; page <= 5; page++) {
        const url = `http://localhost:8000/api/v1/genres/?page=${page}`
        const response = await fetch(url)
        const data = await response.json()

        //Boucle pour écrire les données par page
        for (let j = 0; j < data.results.length; j++) {

            //Création de la balise "options"
            let option = document.createElement("option")
            //Ajout du genre récupéré dans la balise "option"
            option.value = data.results[j].name
            option.textContent = data.results[j].name
            selectElement.appendChild(option)
            i++
        }
    }
    // Ajout de "addEventListener" dans la balise "option" pour afficher les films de la catégorie cliquée
    selectElement.addEventListener("change", () => {
        const genreChoisi = selectElement.value
        classBestMovieAllGender(genreChoisi)
    })
}

// PARTIE DES AUTRES GENRES
async function classBestMovieAllGender(genre) {
    const url = `http://localhost:8000/api/v1/titles/?genre=${genre}&sort_by=-imdb_score&page_size=6`
    const request = await fetch(url)
    const data = await request.json()

    classDisplayBestMovie(".all-gender-grid", data.results)
}

