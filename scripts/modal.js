
//PARTIE OUVRANT LES DETAILS DES FILMS GENERALES
async function openMovieModal(idMovie) {
    const url = `http://localhost:8000/api/v1/titles/${idMovie}`
    const response = await fetch(url)
    const detailMovie = await response.json()

    //Récupération de l'image et ajout de classe ainsi que des éléments
    const modalImg = document.getElementById("movieModalImg")
    modalImg.src = detailMovie.image_url
    modalImg.alt = `Affiche du film ${detailMovie.title}`
    modalImg.classList.add("rounded", "movie-poster")

    //En cas de non réponse de l'URL de l'image
    modalImg.onerror = () => {
        modalImg.onerror = null
        modalImg.src = "images/image-non-disponible.png"
    }

    //Récupération de la div qui contiendra le contenu
    const modalContent = document.getElementById("movieModalContent")
    modalContent.innerHTML = ""   // on vide seulement le texte

    // Création d'un tableau qui sera utilisé dans la boucle pour remplir la modale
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
    //Création d'un "ul"
    const ul = document.createElement("ul")

    //Boucle sur les valeurs du tableau
    //"Label" correspondant à la partie qu'on va afficher dans la modale
    //"Key" est l'élément qu'on récupère de l'API et qu'on va ajouter
    for (const [key, label] of fields) {
        //On récupère le contenu de la clé qu'on assigne à la variable value
        const value = detailMovie[key]
        //Vérification du contenu de la variable "value"
        if (value === null || value === undefined || value === "") continue
        //Création d'une "li"
        const li = document.createElement("li")

        //Gestion de l'écriture des dates dans la modale
        if (Array.isArray(value)) {
            li.textContent = `${label} : ${value.join(", ")}`
        } else if (key === "duration") {
            li.textContent = `${label} : ${value} min`
        } else {
            li.textContent = `${label} : ${value}`
        }

        ul.appendChild(li)
    }
    //Ajout de la "ul" à la div "modalContent"
    modalContent.appendChild(ul)
    //Titre de la modale
    document.getElementById("movieModalTitle").textContent = detailMovie.title || "Détails du film"

    // Instancie une modale Bootstrap à partir de l’élément HTML identifié par "movieModal"
    // Cette instance permet de contrôler la modale en JavaScript (show(), hide(), etc.)
    const modal = new bootstrap.Modal(document.getElementById("movieModal"))
    modal.show()
}


// Récupération du bouton détail dans le HTML
let boutonDetail = document.getElementById("bestMovieDetailsBtn")
boutonDetail.addEventListener("click", async (event) => {
    // Empêche le comportement par défaut (ex : navigation si c’est un lien <a>)
    event.preventDefault()
    const bestMovie = await getBestMovie()
    // Ouvre la modale contenant les informations du film
    openMovieModal(bestMovie.id)
})