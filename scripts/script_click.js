
//PARTIE DES FONCTIONS GENERALES
async function openMovieModal(idMovie) {
    const url = `http://localhost:8000/api/v1/titles/${idMovie}`
    const response = await fetch(url)
    const detailMovie = await response.json()

    const modalBody = document.querySelector(".modal-body")
    modalBody.innerHTML = "" // reset

    const fields = [
        ["genres", "Genres"],
        ["date_published", "Date de sortie"],
        ["rated", "Classification"],
        ["imdb_score", "Score IMDB"],
        ["directors", "Réalisateur"],
        ["actors", "Acteurs"],
        ["duration", "Durée"],
        ["countries", "Pays"],
        ["worldwide_gross_income", "Box-office"],
        ["long_description", "Résumé"]
    ]

    const ul = document.createElement("ul")

    for (const [key, label] of fields) {
        const value = detailMovie[key]
        if (value === null || value === undefined || value === "") continue

        const li = document.createElement("li")

        if (Array.isArray(value)) {
            li.textContent = `${label} : ${value.join(", ")}`
        } else if (key === "duration") {
            li.textContent = `${label} : ${value} min`
        } else {
            li.textContent = `${label} : ${value}`
        }

        ul.appendChild(li)
    }

    modalBody.appendChild(ul)
    // (optionnel mais logique) : titre de la modale
    document.getElementById("movieModalTitle").textContent = detailMovie.title || "Détails du film"

    const modal = new bootstrap.Modal(document.getElementById("movieModal"))
    modal.show()
}


// FONCTION REQUÊTE VERS L'URL
async function fetchUrlApi(url) {
    const request = await fetch(url)
    return await request.json()
}


async function classDisplayBestMovie(containeur, movies) {

    dataBestMovie = fetchUrlApi("?genre=war&sort_by=-imdb_score&page_size=6")

    //Récupération de la div dans laquelle les données vont être écrite
    const divBestMovies = document.querySelector(containeur)
    //if (!divBestMovies) return

    //Création de la "ol", ajout  des attributs et ajout de la "ol" à la "div"
    const ol = document.createElement("ol")
    ol.classList.add("row", "g-1", "list-unstyled", "p-0", "m-0")
    divBestMovies.appendChild(ol)


    for (let i = 0; i < dataBestMovie.results.length; i++) {

        //Création de "li", ajout de la classe et ajout de la "li" à la "ol"
        const li = document.createElement("li")
        li.classList.add("col-6", "col-md-3", "col-lg-2")
        ol.appendChild(li)

        //Création d'une balise "img", ajout de la classe BOOSTRAP à l'image et ajout de l'URL de l'image
        const baliseImg = document.createElement("img")
        baliseImg.classList.add("img-fluid", "rounded")
        baliseImg.src = dataBestMovie.results[i].image_url

        //Ajout du "addEventListener" à l'image
        baliseImg.addEventListener("click", () => {
        openMovieModal(dataBestMovie.results[i].id)
        })

        li.appendChild(baliseImg)
        }
    }





// Fonction générique chargée de gérer UNE section de films :
// - elle reçoit le conteneur HTML cible
// - elle reçoit l’URL de l’API à appeler
// - elle orchestre la récupération des données et leur affichage
async function loadSection(containerSelector, url) {
    const data = await fetchUrlApi(url)
    
    // Affiche les films dans le conteneur ciblé par containerSelector.
    // data.results correspond à la liste des films (tableau d'objets film)
    classDisplayBestMovie(containerSelector, data.results)
    }

async function initPage() {
    // Liste des sections de films à afficher sur la page.
    // Chaque élément du tableau représente UNE section.
    const sections = [
        
        // - container : sélecteur CSS du conteneur HTML où afficher les films
        // - url : endpoint de l’API permettant de récupérer les films correspondants
        // Section des films les mieux notés toutes catégories confondues
        { container: ".best-imdb-movies", url: "URL_1" },

        // Section des films les mieux notés du genre ACTION
        { container: ".action",          url: "URL_2" },

         // Section des films les mieux notés du genre WAR
        { container: ".war",             url: "URL_3" }
    ]

    // Parcourt la liste des sections définies dans le tableau "sections".
    // À chaque itération, "section" représente UN objet de configuration
    // contenant les informations nécessaires pour afficher une section.
    for (const section of sections) {

        // Appelle la fonction loadSection pour :
        // - récupérer les données via l’URL associée à la section
        // - afficher les films dans le conteneur HTML correspondant
        await loadSection(section.container, section.url)

        /*
        sections = liste
        section = un élément de la liste (un objet)
        section.container = où affiche
        section.url = quoi récupérer
        await = on attend que la section soit chargée avant de passer à la suivante*/
    }
    }


// Attend que le document HTML soit entièrement chargé et analysé
// avant d’exécuter la fonction initPage.
// Cela garantit que tous les éléments du DOM existent
// au moment où le JavaScript tente de les sélectionner ou de les modifier.
document.addEventListener("DOMContentLoaded", initPage)







/*
async function initPage() {
    await setImageBestMovie()
    await setTitleBestMovie()
    await setResumeBestMovie()
    await selectOtherBestMovies()
    await classDisplayBestMovie("best-imdb-movies", movies)
    await classDisplayBestMovie("action", movies)
    await classDisplayBestMovie("war", movies)
}

document.addEventListener("DOMContentLoaded", () => {
    initPage()
})
*/



//FONCTION DE RECUPERATION DES 6 MEILLEURS FILMS
async function classFetchBestMovie(genre) {

    let urlBestMovie = `http://localhost:8000/api/v1/titles/?genre=${genre}&sort_by=-imdb_score&page_size=6`
    const requestBestMovie = await fetch(urlBestMovie)
    const dataBestMovie = await requestBestMovie.json()

    //Récupération de la div dans laquelle les données vont être écrite
    let divBestMovies = document.querySelector(`.${genre}`)

    //Création de la "ol", ajout de la classe et ajout de la "ol" dans la div
    let ol = document.createElement("ol")
    ol.classList.add("row", "g-1", "list-unstyled", "p-0", "m-0")
    divBestMovies.appendChild(ol)

    for (let i = 0; i < dataBestMovie.results.length; i++){

        //Création de "li", ajout de la classe et ajout de la "li" à la "ol"
        let li = document.createElement("li")
        ol.appendChild(li)
        li.classList.add("col-6", "col-md-3", "col-lg-2")

        //Création d'une balise "img"
        let baliseImg = document.createElement("img")
        // Ajout de la classe BOOSTRAP à l'image
        baliseImg.classList.add("img-fluid", "rounded")

        //Ajout du "addEventListener" à l'image
        baliseImg.addEventListener("click", () => {
        openMovieModal(dataBestMovie.results[i].id)
        })

        //Ajout de l'url de l'API à l'image
        baliseImg.src = dataBestMovie.results[i].image_url
        //Ajout de la balise "img" à la "li"
        li.appendChild(baliseImg)
    }
}
