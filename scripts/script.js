// Fonction extrayant le meilleur film
async function getBestMovie() {
  const reponse = await fetch("http://localhost:8000/api/v1/titles/?sort_by=-imdb_score&page_size=1")
  const data = await reponse.json()

  // Retour des datas du meilleur film
  return data.results[0]
}


// RECUPERATION DES DATAS DU MEILLEUR FILM

//Affichage de l'image du meilleur film
async function setImageBestMovie() {
  let leMeilleurFilm = await getBestMovie() 
  let bestMovieUrl = leMeilleurFilm.url

  // Récupération de l'URL du meilleur film
  let urlBestMovie = leMeilleurFilm.url

  // Connexion à l'URL du meilleur film
  let requestUrl = await fetch(urlBestMovie)
  let responseUrl = await requestUrl.json()

  // Sélection de l'image dans le HTML
  let imageDivBestMovie = document.querySelector(".best_movie img")

  //Modification de l'URL de l'image dans le HTML
  imageDivBestMovie.src = responseUrl.image_url
  imageDivBestMovie.alt = `Image du film ${leMeilleurFilm.title}`

}

//Modification du titre du meilleur film dans le fichier HTML
async function setTitleBestMovie() {
  // Récupération du titre du film dans le HTML
  let titleDivBestMovie = document.querySelector(".name-film")
  // Récupération du film dans l'API
  let bestMovie = await getBestMovie()
  // Modification du nom du film dans le HTML
  titleDivBestMovie.innerText = bestMovie.title
}


// Récupération du résumé du meilleur film
async function setResumeBestMovie() {
  // Récupération du meilleur film
  let leMeilleurFilm = await getBestMovie()
  // Récupération de l'URL du meilleur film
  let urlBestMovie = leMeilleurFilm.url
  // Connexion à l'URL du meilleur film
  let requestUrl = await fetch(urlBestMovie)
  let responseUrl = await requestUrl.json()
  // Sélection du résumé dans le HTML
  let resumeDivBestMovie = document.querySelector(".resume-movie")
  //Modification du resumé dans le HTML
  resumeDivBestMovie.innerText = responseUrl.long_description
}



// PARTIE DES AUTRES GENRES
async function classBestMovieAllGender(genre) {
  const url = `http://localhost:8000/api/v1/titles/?genre=${genre}&sort_by=-imdb_score&page_size=6`
  const request = await fetch(url)
  const data = await request.json()

  // Récupération du conteneur d'affichage
  const container = document.querySelector(".all-gender-grid")
  //console.log("Affichage de la div : ",container)
  container.innerHTML = "" // reset

  // Création de la ul
  const ul = document.createElement("ul")
  ul.classList.add("row", "g-1", "list-unstyled", "p-0", "m-0")

  // Boucle de création des 6 li + img
  for (let i = 0; i < data.results.length && i < 6; i++) {
    // Création des "li"
    const li = document.createElement("li")
    li.classList.add("col-6", "col-md-3", "col-lg-2")
    

    // Création des images avec leurs attributs
    const img = document.createElement("img")
    img.src = data.results[i].image_url;
    img.alt = `Affiche du film ${data.results[i].title}`

    img.classList.add("img-fluid", "rounded")
    //Ajout des images dans les "li" et des "li" dans "ul"
    li.appendChild(img)
    ul.appendChild(li)
  }

  // Ajout de l'ul dans le conteneur
  container.appendChild(ul)
}