// Base de l'API
const API_BASE_URL = "http://localhost:8000/api/v1"


/*
 * FONCTION REQUÊTE VERS L'API
*/
async function fetchUrlApi(url) {
    const request = await fetch(url)
    return await request.json()
}

/*
 * FONCTION CREANT LES ELEMENTS A AFFICHER PAR SECTION
*/
async function classDisplayBestMovie(containerSelector, movies) {

    //Récupération de la div dans laquelle les données vont être écrite
    const container = document.querySelector(containerSelector)
    container.innerHTML = "" // reset des éléments présents s'il y en a 

    //Création de la "ol", ajout  des attributs et ajout de la "ol" à la "div"
    const ol = document.createElement("ol")

    // - row           : active le système de grille Bootstrap
    // - list-unstyled : supprime les styles par défaut de la liste
    ol.classList.add("row", "g-1", "list-unstyled", "p-0", "m-0")
    container.appendChild(ol)

    // Tableau pour stocker les <li> (utile pour Voir plus / moins)
    const itemsLi = []


    for (let i = 0; i < movies.length; i++) {

        //Création de "li", ajout de la classe et ajout de la "li" à la "ol"
        const li = document.createElement("li")
        li.classList.add("col-12", "col-md-6", "col-lg-4")
        itemsLi.push(li)
        
        //ol.appendChild(li)

        // Affichage mobile
        if (i <= 2) {
            // Masque l’élément <li> sur mobile
            li.classList.add("d-none", "d-md-block")
        }
        //Affichage tablette
        if (i >= 4) {
            // Gère l’affichage de l’élément <li> selon la taille d’écran
            // - d-md-none   : masque l’élément sur tablette (>= md)
            // - d-lg-block  : affiche l’élément sur écran large (>= lg)
            li.classList.add("d-md-none", "d-lg-block")
        }

        //Création d'une balise "img", ajout de la classe BOOSTRAP à l'image et ajout de l'URL de l'image
        const img = document.createElement("img")
        // - rounded       : applique des coins arrondis (Bootstrap)
        // - movie-poster  : classe personnalisée pour le style spécifique des affiches
        img.classList.add("rounded", "movie-poster")
        img.src = movies[i].image_url
        img.alt = `Affiche du film ${movies[i].title}`

        // Si l'image ne charge pas, on affiche l'image par défaut
        img.onerror = () => {
            img.onerror = null
            img.src = "images/image-non-disponible.png"
        }

        //Ajout du "addEventListener" à l'image
        img.addEventListener("click", () => {
            openMovieModal(movies[i].id)
        })
        ol.appendChild(li)
        li.appendChild(img)
    }

    // Ajout du comportement Voir plus / Voir moins
    setupSeeMore(container, itemsLi)
}


// Fonction générique chargée de gérer UNE section de films :
// - elle reçoit le conteneur HTML cible
// - elle reçoit l’URL de l’API à appeler
// - elle orchestre la récupération des données et leur affichage
async function loadSection(containerSelector, url, excludeMovieId = null) {
    const data = await fetchUrlApi(url)
    let movies = data.results

    // Si on veut exclure un film (ex: meilleur film), on le filtre
    if (excludeMovieId !== null) {
        // Filtre le tableau movies en supprimant le film dont l’id correspond à excludeMovieId
        movies = movies.filter(movie => movie.id !== excludeMovieId)
    }

    // On garde 6 films max
    // Limite le tableau movies aux 6 premiers éléments
    // slice(0, 6) retourne un nouveau tableau contenant les index 0 à 5
    movies = movies.slice(0, 6)


    // Affiche les films dans le conteneur ciblé par containerSelector.
    classDisplayBestMovie(containerSelector, movies)
}



/*
 * GESTION DE L'AFFICHAGE VOIR PLUS/VOIR MOINS
 */

//Applique la visibilité par défaut des films en fonction de la taille d'écran
function applyDefaultVisibility(itemsLi) {
    // On parcourt les "li" récupérés de la sections concernées
    for (let i = 0; i < itemsLi.length; i++) {
        // On récupère chaque "li"
        const li = itemsLi[i]

        // Nettoyage complet des classes
        li.classList.remove("d-none", "d-md-block", "d-md-none", "d-lg-block")

        // Si plus de 2 films = on cache sur mobile et rend visible à partir de la tablette (md)
        if (i >= 2) {
            li.classList.add("d-none", "d-md-block")
        }
        // Si plus de 4 films = on cache aussi sur tablette et rend visible uniquement sur desktop (lg)
        if (i >= 4) {
            li.classList.add("d-md-none", "d-lg-block")
        }
    }
}


//Supprime toutes les classes afin d'afficher tous les films
function showAll(itemsLi) {
    for (const li of itemsLi) {
        // Nettoyage complet des classes sur le "li"
        li.classList.remove("d-none", "d-md-block", "d-md-none", "d-lg-block");
        // Pas besoin d'ajouter d-block : sans classes d-*, l'élément s'affiche
    }
}



    // GESTION DU BOUTON VOIR PLUS / VOIR MOINS
function setupSeeMore(container, itemsLi) {

    // Applique l'état initial proprement
    applyDefaultVisibility(itemsLi)

    // Création du bouton
    const btn = document.createElement("button")
    btn.type = "button"
    btn.textContent = "Voir plus"

    // Styles Bootstrap
    // d-lg-none = le bouton disparaît sur desktop
    btn.classList.add("btn", "btn-primary", "btn-sm", "mt-2", "d-lg-none")

    // Ajout du bouton dans la section
    container.appendChild(btn)

    // Affichage étendu ou non
    let expanded = false

    // GESTION DU CLIC
    btn.addEventListener("click", () => {
        //Changement d'état du mode expanded
        expanded = !expanded

        if (expanded) {
            //Si "expanded" est true = On affiche tous les films
            showAll(itemsLi) //Supprime toutes les classes afin d'afficher tous les films
            // Changement du contenu dans le bouton
            btn.textContent = "Voir moins"
            }

        else {
            // Sinon si "expanded" est false ou repasse à false  = On remet l'affichage par défaut
            for (let i = 0; i < itemsLi.length; i++) {
                applyDefaultVisibility(itemsLi) //Applique la visibilité par défaut des films en fonction de la taille d'écran
                // Changement du contenu dans le bouton
                btn.textContent = "Voir plus"
            }
        }
    })
}
