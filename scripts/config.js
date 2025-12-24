async function initPage() {
    //Appel des différentes fonctions
    const bestMovie = await getBestMovie()
    await setImageBestMovie()
    await setTitleBestMovie()
    await setResumeBestMovie()
    await selectAllGender()

      // ===== FILMS LES MIEUX NOTÉS (SANS DOUBLON) =====
    await loadSection(
        ".best-imdb-movies", //container = la partie où sera affiché les éléments
        "http://localhost:8000/api/v1/titles/?sort_by=-imdb_score&page_size=7", //endpoint
        bestMovie.id // le meilleur film à ne pas afficher
    )

    // Liste des sections de films à afficher sur la page.
    // Chaque élément du tableau représente une section.
    const sections = [
        
        // container = sélecteur CSS de la balise HTML où afficher les films
        // url = endpoint de l’API permettant de récupérer les films correspondants

        // Section des films les mieux notés du genre ACTION
        { container: ".action", url: "http://localhost:8000/api/v1/titles/?genre=action&sort_by=-imdb_score&page_size=6"},

         // Section des films les mieux notés du genre WAR
        { container: ".war", url: "http://localhost:8000/api/v1/titles/?genre=war&sort_by=-imdb_score&page_size=6" }
    ]

    // Parcourt la liste des sections définies dans le tableau "sections".
    // À chaque itération, "section" représente un objet de configuration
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