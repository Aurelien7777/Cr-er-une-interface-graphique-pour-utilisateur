
// Fonction extrayant le meilleur film
async function getBestMovie() {
  const reponse = await fetch("http://localhost:8000/api/v1/titles/?sort_by=-imdb_score&page_size=1");
  const data = await reponse.json();

  // Retour des datas du meilleur film
  return data.results[0]
}

getBestMovie()


// RECUPERATION DES DATAS DU MEILLEUR FILM

//Affichage de l'image du meilleur film
async function setImageBestMovie() {
  let leMeilleurFilm = await getBestMovie() 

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

setImageBestMovie()

//Modification du titre du meilleur film dans le fichier HTML
async function setTitleBestMovie() {
  // Récupération du titre du film dans le HTML
  let titleDivBestMovie = document.querySelector(".name-film")
  // Récupération du film dans l'API
  let bestMovie = await getBestMovie()
  // Modification du nom du film dans le HTML
  titleDivBestMovie.innerText = bestMovie.title
}

setTitleBestMovie()

// Récupération du résumé du meilleur film
async function setResumeBestMovie() {
  // Récupération du meilleur film
  let leMeilleurFilm = await getBestMovie()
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


// Ajout des films les mieux notés dans le HTML 
async function setOtherBestMovies() {
  // Récupération des meilleurs films dans le HTML
  let divBestImdbMovies = document.querySelector(".best-imdb-movies ol")
  //console.log(divBestImdbMovies.children.length)
  //console.log(divBestImdbMovies.children)

  // Récupération de la liste des meilleurs film
  let bestMovies = await getBestMovies()
  //console.log("MEILLEURS FILMS : ", bestMovies)

  for (let i = 0; i < divBestImdbMovies.children.length; i++){
    //console.log(divBestImdbMovies.children[i])
    //console.log("Récupération des meilleurs films : ",bestMovies[i])
    //divBestImdbMovies.children[i].innerText = bestMovies[i].title

    //Création d'une balise "img"
    let baliseImageMovie = document.createElement("img");
    baliseImageMovie.classList.add("element");
    //Ajout de la balise dans dans la "li"
    divBestImdbMovies.children[i].appendChild(baliseImageMovie)
    baliseImageMovie.src = bestMovies[i].image_url

  }
}

setOtherBestMovies() 





// PARTIE DES GENRES CHOISIS POUR ETRE AFFICHE


// Récupérer les meilleurs films d'action
async function classBestMovieAction(genre) {
  genre = "ACTION"
  let urlBestMovieAction = `http://localhost:8000/api/v1/titles/?genre=${genre}&imdb_score_min=9`
  const requestBestAction = await fetch(urlBestMovieAction)
  const dataBestAction = await requestBestAction.json()

  // Initialisation de variable
  let bestMovie = null
  let bestScore = 0

  for (let i = 0; i < dataBestAction.results.length; i++) {
    // Récupération du film
    let movie = dataBestAction.results[i]

    // conversion string to number
    let score = Number(movie.imdb_score)

    // MAJ des variable
    if (score > bestScore) {
      bestScore = score
      bestMovie = movie
    }
  }

  /*console.log("Meilleur film du genre action:", bestMovie.title)
  console.log("Score IMDB :", bestScore)
  console.log("Nombre de vote : ",bestMovie.votes )
  console.log("Lien IMDB :", bestMovie.imdb_url)*/
}

classBestMovieAction()






async function setGenderInMyFile() {
  //allGender = await displayResultGender()

  // Récupération de la partie contenant les autres genres
  containeurOtherMovies = document.querySelectorAll(".container-other-movies li")

  for(let i = 0; i < containeurOtherMovies.length; i++){
    console.log(containeurOtherMovies[i])
    //containeurOtherMovies[i].innerText = allGender[i]
  }
}




// RECUPERATION DE TOUS LES GENRES
async function fetchAllGender() {
  const url = "http://localhost:8000/api/v1/genres/"
  const response = await fetch(url)
  const responseJson = await response.json()

  console.log("REPONSE A LA REQUETE",responseJson)

  for(let i in responseJson) {
    console.log(i.results)
  }
}





