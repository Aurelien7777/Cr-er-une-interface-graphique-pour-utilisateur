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

  imageDivBestMovie.classList.add("rounded", "movie-poster")
  // Si l'image ne charge pas, on affiche l'image par défaut
  imageDivBestMovie.onerror = () => {
  imageDivBestMovie.src = "images/image-non-disponible.png"
  }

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
