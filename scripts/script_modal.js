
//PARTIE OUVRANT LES DETAILS DES FILMS GENERALES
async function openMovieModal(idMovie) {
    const url = `http://localhost:8000/api/v1/titles/${idMovie}`
    const response = await fetch(url)
    const detailMovie = await response.json()

    // ====== JUSTE APRÈS CETTE LIGNE ======
    const modalImg = document.getElementById("movieModalImg")
    modalImg.src = detailMovie.image_url
    modalImg.alt = `Affiche du film ${detailMovie.title}`
    modalImg.classList.add("rounded", "movie-poster")

    modalImg.onerror = () => {
        modalImg.onerror = null
        modalImg.src = "images/image-non-disponible.png"
    }

    /*const modalBody = document.querySelector(".modal-body")
    modalBody.innerHTML = "" // reset */

    const modalContent = document.getElementById("movieModalContent")
    modalContent.innerHTML = ""   // on vide seulement le texte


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

    modalContent.appendChild(ul)
    // (optionnel mais logique) : titre de la modale
    document.getElementById("movieModalTitle").textContent = detailMovie.title || "Détails du film"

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