// Base de l'API (évite de répéter l'URL partout)
const API_BASE_URL = "http://localhost:8000/api/v1"

// FONCTION REQUÊTE VERS L'API
async function fetchUrlApi(url) {
    const request = await fetch(url)
    return await request.json()
}


async function classDisplayBestMovie(containerSelector, movies) {

    //Récupération de la div dans laquelle les données vont être écrite
    //const divBestMovies = document.querySelector(containeur)
    const container = document.querySelector(containerSelector)
    container.innerHTML = "" // reset

    //Création de la "ol", ajout  des attributs et ajout de la "ol" à la "div"
    const ol = document.createElement("ol")
    ol.classList.add("row", "g-1", "list-unstyled", "p-0", "m-0")
    container.appendChild(ol)


    for (let i = 0; i < movies.length; i++) {

        //Création de "li", ajout de la classe et ajout de la "li" à la "ol"
        const li = document.createElement("li")
        li.classList.add("col-6", "col-md-3", "col-lg-2")
        ol.appendChild(li)

        //Création d'une balise "img", ajout de la classe BOOSTRAP à l'image et ajout de l'URL de l'image
        const img = document.createElement("img")
        img.classList.add("img-fluid", "rounded")
        img.src = movies[i].image_url
        img.alt = `Affiche du film ${movies[i].title}`

        //Ajout du "addEventListener" à l'image
        img.addEventListener("click", () => {
        openMovieModal(movies[i].id)
        })

        li.appendChild(img)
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

