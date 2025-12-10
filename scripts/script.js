
// Fonction extrayant les meilleurs films
async function getBestMovies() {
  const maCollectionDeFilms = [] // Création d'une liste pour stocke les films
  const reponse = await fetch("http://localhost:8000/api/v1/titles/?imdb_score_min=9.6&imdb_score_max=10");
  const data = await reponse.json();

  for (let i = 0; i < data.results.length; i++) {
    maCollectionDeFilms.push(data.results[i]) // Ajout des films dans la liste
  }
  // Retour de ma liste afin de pouvoir l'exploiter ailleurs dans le code
  return maCollectionDeFilms
}



// Création de la variable contenant la liste des meilleurs
const listBestMovies = getBestMovies()



//Fonction servant à la récupération des datas pour les exploiter
async function findBestMovie() {
  let theBestMovie = "" 
  let imdbBestMovie = 0
  let nbVotes = 0

  // Récupération de la liste des meilleurs film
  let bestMovies = await getBestMovies()  
  for(let i = 0; i < bestMovies.length; i++) {
    //Affichage des informations des films
    //console.log("Nom du film : ",bestMovies[i].title,"Note du film : ",bestMovies[i].imdb_score,"Nombre de votes : ", bestMovies[i].votes)
    // Comparaison des scores et nombres de votes des films
    if (bestMovies[i].imdb_score >= imdbBestMovie && bestMovies[i].votes >= nbVotes) {
      theBestMovie = bestMovies[i]
    }
  }
  // Meilleur film
  //console.log("Le meilleur film est : ",theBestMovie)
  return theBestMovie
}

let leMeilleurFilm = findBestMovie() 

let imageDivBestMovie = document.querySelector(".best_movie img")
console.log(imageDivBestMovie)

/*
async function ecrireDansHtml() {
  let bestMovie = await findBestMovie() 
  let imageMovie = document.querySelector(".box image-movie")
  console.log(imageMovie)
}*/

























