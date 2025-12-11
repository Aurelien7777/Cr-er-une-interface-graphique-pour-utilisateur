//RECUPERATION DES MEILLEURS FILMS
// Fonction extrayant les meilleurs films
async function getBestMovies() {
  const maCollectionDeFilms = [] // Création d'une liste pour stocke les films
  const reponse = await fetch("http://localhost:8000/api/v1/titles/?imdb_score_min=9.3&imdb_score_max=10");
  const data = await reponse.json();

  for (let i = 0; i < data.results.length; i++) {
    maCollectionDeFilms.push(data.results[i]) // Ajout des films dans la liste
  }
  // Retour de ma liste afin de pouvoir l'exploiter ailleurs dans le code
  return maCollectionDeFilms
}


//FONCTION QUI EXTRAIT LE MEILLEUR FILM
async function findBestMovie() {
  let theBestMovie = "" 
  let imdbBestMovie = 0
  let nbVotes = 0

  // Récupération de la liste des meilleurs film
  let bestMovies = await getBestMovies()  

  // Boucle sur les meilleurs films
  for(let i = 0; i < bestMovies.length; i++) {
    /*console.log("Nom du film : ",bestMovies[i].title,
      "Note du film : ",bestMovies[i].imdb_score,
      "Nombre de votes : ", bestMovies[i].votes)*/

    // Comparaison des scores et nombres de votes des films
    if (
      bestMovies[i].imdb_score > imdbBestMovie ||
      bestMovies[i].imdb_score === imdbBestMovie && bestMovies[i].votes > nbVotes) 
      {
      imdbBestMovie = bestMovies[i].imdb_score
      nbVotes = bestMovies[i].votes 
      theBestMovie = bestMovies[i]
      //console.log("IN LOOP BEST MOVIE :", theBestMovie.title)
    }
    //console.log("Meilleur film trouvé :", theBestMovie)
  }
  // Meilleur film
  return theBestMovie
}




// RECUPERATION DES DATAS DU MEILLEUR FILM

//Affichage de l'image du meilleur film
async function setImageBestMovie() {
  let leMeilleurFilm = await findBestMovie() 
  // Récupération de l'URL du meilleur film
  urlBestMovie = leMeilleurFilm.url
  // Connexion à l'URL du meilleur film
  let requestUrl = await fetch(urlBestMovie)
  let responseUrl = await requestUrl.json()
  // Sélection de l'image dans le HTML
  let imageDivBestMovie = document.querySelector(".best_movie img")
  //Modification de l'URL de l'image dans le HTML
  imageDivBestMovie.src = responseUrl.image_url
  imageDivBestMovie.alt = `Image du film ${leMeilleurFilm.title}`
}

setImageBestMovie()

//Modification du titre du meilleur film dans le fichier HTML
async function setTitleBestMovie() {
  // Récupération du titre du film dans le HTML
  let titleDivBestMovie = document.querySelector(".best_movie p")

  // Récupération du film dans l'API
  let bestMovie = await findBestMovie() 
  // Modification du nom du film dans le HTML
  titleDivBestMovie.innerText = bestMovie.title
}

setTitleBestMovie()

// Récupération du résumé du meilleur film
async function setResumeBestMovie() {
  // Récupération du meilleur film
  let leMeilleurFilm = await findBestMovie() 
  // Récupération de l'URL du meilleur film
  urlBestMovie = leMeilleurFilm.url
  // Connexion à l'URL du meilleur film
  let requestUrl = await fetch(urlBestMovie)
  let responseUrl = await requestUrl.json()
  // Sélection du résumé dans le HTML
  let resumeDivBestMovie = document.querySelector(".box.resume-movie")
  //Modification du resumé dans le HTML
  resumeDivBestMovie.innerText = responseUrl.long_description
  
  
}

setResumeBestMovie()






// PARTIE DES AUTRES MEILLEURS FILMS

// Ajout des meilleurs films dans le HTML 
async function setOtherBestMovies() {
  // Récupération des meilleurs films dans le HTML
  let divBestImdbMovies = document.querySelector(".best-imdb-movies ol")
  //console.log(divBestImdbMovies.children.length)
  //console.log(divBestImdbMovies.children)

  // Récupération de la liste des meilleurs film
  let bestMovies = await getBestMovies()
  //console.log("MEILLEURS FILMS : ", bestMovies)
  for (let i = 0; i < divBestImdbMovies.children.length + 1; i++){
    //console.log(divBestImdbMovies.children[i])
    //console.log("Récupération des meilleurs films : ",bestMovies[i])
    divBestImdbMovies.children[i].innerText = bestMovies[i].title
  }
}

setOtherBestMovies() 





// PARTIE DES GENRES

async function fetchGenderMovie() {
  let response = await fetch("http://localhost:8000/api/v1/genres/")
  let responseGender = await response.json()
  console.log("REPONSE POUR GENRE : ",responseGender)
  for (let i = 0; i < dataGender.length; i++) {
    console.log("AFFICHAGE DES GENRES : ",dataGender)
  }
  return dataGender
}

























